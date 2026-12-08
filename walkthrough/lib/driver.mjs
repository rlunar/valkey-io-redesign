// Runs the steps of a tour in a Playwright page. Every action that expects
// something waits for it (with a timeout) and fails with a clear message, so
// a broken feature fails the walkthrough instead of being skipped.

export const VERBS = {
  goto: { args: [1, 1], doc: 'goto(path)' },
  click: { args: [1, 1], doc: 'click(selector)' },
  hover: { args: [1, 1], doc: 'hover(selector)' },
  type: { args: [2, 2], doc: 'type(selector, text)' },
  key: { args: [1, 1], doc: 'key(combo), e.g. "Control+k"' },
  scroll: { args: [1, 1], doc: 'scroll(selector)' },
  scrollBy: { args: [1, 1], doc: 'scrollBy(px)' },
  wait: { args: [1, 1], doc: 'wait(ms)' },
  waitFor: { args: [1, 2], doc: 'waitFor(selector, timeoutMs?)' },
  expectText: { args: [2, 3], doc: 'expectText(selector, substring, timeoutMs?)' },
  expectCount: { args: [2, 3], doc: 'expectCount(selector, minimum, timeoutMs?)' },
  expectUrl: { args: [1, 2], doc: 'expectUrl(substring, timeoutMs?)' },
  expectJs: { args: [1, 2], doc: 'expectJs(expression that returns true, timeoutMs?)' },
  theme: { args: [1, 1], doc: 'theme("light" | "dark"): clicks the header toggle if needed' },
  focus: { args: [1, 1], doc: 'focus(selector): keyboard focus without a click' },
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const wordsIn = (s) => s.trim().split(/\s+/).filter(Boolean).length;

/** How long a caption stays on screen at least: long enough to read. */
export const readMs = (text) => Math.min(7500, 1200 + wordsIn(text) * 300);

export class Runner {
  constructor({ page, base, emit, log = () => {}, timeout = 12000 }) {
    this.page = page;
    this.base = base.replace(/\/$/, '');
    this.emit = emit;
    this.log = log;
    this.timeout = timeout;
    this.mouse = { x: 80, y: 80 };
    this.visited = new Set();
  }

  loc(selector) {
    return this.page.locator(selector).first();
  }

  async caption(text, label = '') {
    await this.page.evaluate(([t, l]) => window.__wtCaption?.(t, l), [text, label]).catch(() => {});
  }

  /** Move the pointer like a person: eased, taking time proportional to the distance. */
  async glide(x, y) {
    const { x: x0, y: y0 } = this.mouse;
    const dist = Math.hypot(x - x0, y - y0);
    const ms = Math.min(1100, 260 + dist * 0.9);
    const steps = Math.max(8, Math.round(ms / 18));
    for (let i = 1; i <= steps; i++) {
      const k = ease(i / steps);
      await this.page.mouse.move(x0 + (x - x0) * k, y0 + (y - y0) * k);
      await sleep(ms / steps);
    }
    this.mouse = { x, y };
  }

  async moveTo(selector) {
    const el = this.loc(selector);
    await el.waitFor({ state: 'visible', timeout: this.timeout });
    await el.evaluate((n) => n.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'smooth' }));
    // Smooth scrolling takes a variable time: aim only once the element has stopped moving.
    let box = await el.boundingBox();
    for (let still = 0, i = 0; still < 3 && i < 60; i++) {
      await sleep(90);
      const next = await el.boundingBox();
      still = next && box && Math.abs(next.y - box.y) < 0.5 && Math.abs(next.x - box.x) < 0.5 ? still + 1 : 0;
      box = next;
    }
    if (!box) throw new Error(`no box for ${selector}`);
    await this.glide(box.x + Math.min(box.width / 2, 140), box.y + box.height / 2);
    return el;
  }

  async poll(what, fn, timeout = this.timeout) {
    const end = Date.now() + timeout;
    let last;
    while (Date.now() < end) {
      try {
        last = await fn();
        if (last === true) return;
      } catch (e) {
        last = e.message;
      }
      await sleep(120);
    }
    throw new Error(`${what} (last: ${typeof last === 'string' ? last : JSON.stringify(last)})`);
  }

  async act([verb, ...args]) {
    const p = this.page;
    switch (verb) {
      case 'goto': {
        await p.goto(this.base + args[0], { waitUntil: 'load' });
        await p.waitForFunction(() => !!document.getElementById('wt-caption'), null, { timeout: 5000 }).catch(() => {});
        this.visited.add(new URL(p.url()).pathname);
        await sleep(700);
        break;
      }
      case 'click': {
        await this.moveTo(args[0]);
        await sleep(180);
        await p.mouse.down();
        await sleep(70);
        await p.mouse.up();
        await sleep(350);
        this.visited.add(new URL(p.url()).pathname);
        break;
      }
      case 'hover':
        await this.moveTo(args[0]);
        await sleep(500);
        break;
      case 'focus':
        await this.loc(args[0]).focus();
        await sleep(300);
        break;
      case 'type': {
        await this.moveTo(args[0]);
        await p.mouse.down();
        await p.mouse.up();
        await sleep(250);
        await p.keyboard.type(args[1], { delay: 85 });
        await sleep(450);
        break;
      }
      case 'key':
        await p.keyboard.press(args[0]);
        await sleep(450);
        break;
      case 'scroll':
        await this.moveTo(args[0]);
        break;
      case 'scrollBy':
        await p.evaluate((px) => window.scrollBy({ top: px, behavior: 'smooth' }), args[0]);
        await sleep(Math.min(1400, 450 + Math.abs(args[0]) * 0.8));
        break;
      case 'wait':
        await sleep(args[0]);
        break;
      case 'waitFor':
        await this.loc(args[0]).waitFor({ state: 'visible', timeout: args[1] ?? this.timeout });
        break;
      case 'expectText':
        await this.poll(`expected "${args[1]}" in ${args[0]}`, async () => {
          // innerText for HTML (visible text only); SVG elements have none, so fall back to textContent.
          const texts = await p.locator(args[0]).evaluateAll((els) => els.map((e) => e.innerText ?? e.textContent));
          return texts.join('\n').includes(args[1]) ? true : texts.join(' | ').slice(0, 120);
        }, args[2]);
        break;
      case 'expectCount':
        await this.poll(`expected at least ${args[1]} of ${args[0]}`, async () => {
          const n = await p.locator(args[0]).count();
          return n >= args[1] ? true : n;
        }, args[2]);
        break;
      case 'expectUrl':
        await this.poll(`expected URL containing ${args[0]}`, async () => (p.url().includes(args[0]) ? true : p.url()), args[1]);
        break;
      case 'expectJs':
        await this.poll(`expected ${args[0]}`, async () => (await p.evaluate(args[0])) === true, args[1]);
        break;
      case 'theme': {
        const now = await p.evaluate(() => document.documentElement.dataset.theme);
        if (now !== args[0]) {
          await this.moveTo('[data-theme-toggle]');
          await sleep(150);
          await p.mouse.down();
          await p.mouse.up();
          await sleep(500);
        }
        await this.poll(`theme ${args[0]}`, async () => ((await p.evaluate(() => document.documentElement.dataset.theme)) === args[0] ? true : 'other'));
        break;
      }
      default:
        throw new Error(`unknown action "${verb}"`);
    }
  }

  /** One chapter: marker for the replay timeline, then its steps. */
  async chapter(ch, index, total) {
    const label = `${index + 1}/${total} · ${ch.title}`;
    this.emit({ type: 5, timestamp: Date.now(), data: { tag: 'chapter', payload: { id: ch.id, title: ch.title, index } } });
    this.log(`chapter ${label}`);
    for (const step of ch.steps) {
      const shown = Date.now();
      if (step.say) await this.caption(step.say, label);
      for (const a of step.do ?? []) {
        try {
          await this.act(a);
        } catch (e) {
          throw new Error(`chapter "${ch.id}", step "${(step.say ?? '').slice(0, 50)}", action ${JSON.stringify(a)}: ${e.message}`);
        }
      }
      if (step.say) {
        const rest = (step.hold ?? readMs(step.say)) - (Date.now() - shown);
        if (rest > 0) await sleep(rest);
      } else if (step.hold) {
        await sleep(step.hold);
      }
    }
    await this.caption('', '');
    await sleep(300);
  }
}
