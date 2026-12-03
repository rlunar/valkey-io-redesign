// Browser side of src/components/Topology.astro: d3 moves requests along the
// statically drawn links. One short scenario per topology, looped while the
// figure is on screen. Nothing moves with prefers-reduced-motion.
import { select, type Selection } from 'd3-selection';
import 'd3-transition';
import { easeCubicInOut, easeCubicOut } from 'd3-ease';
import { CACHING_COMMANDS, CLUSTER_KEYS, edgePoint, keySlot, layout, NODE_SIZE, ranking, shardOf, slotRanges, type Layout, type TopoNode, type TopologyKind } from './topology-core';

type Fig = {
  layout: Layout;
  svg: Selection<SVGSVGElement, unknown, null, undefined>;
  packets: Selection<SVGGElement, unknown, null, undefined>;
  node: (id: string) => TopoNode;
  alive: () => boolean;
};

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** A dot travelling from one node's edge to another's (`lost` fades out halfway). */
function packet(f: Fig, from: string, to: string, opts: { cls?: string; lost?: boolean; ms?: number } = {}): Promise<void> {
  if (!f.alive()) return Promise.resolve();
  const a = edgePoint(f.node(from), f.node(to));
  const b = edgePoint(f.node(to), f.node(from));
  const end = opts.lost ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } : b;
  const dot = f.packets.append('circle').attr('class', `topo-packet ${opts.cls ?? ''}`).attr('r', 5).attr('cx', a.x).attr('cy', a.y).attr('opacity', 0);
  return dot
    .transition().duration(120).attr('opacity', 1)
    .transition().duration(opts.ms ?? 700).ease(easeCubicInOut).attr('cx', end.x).attr('cy', end.y)
    .transition().duration(opts.lost ? 250 : 120).attr('opacity', 0)
    .remove()
    .end()
    .catch(() => undefined);
}

/** A ring that grows out of a node: "this node just did something". */
function pulse(f: Fig, id: string): Promise<void> {
  if (!f.alive()) return Promise.resolve();
  const n = f.node(id);
  const r = NODE_SIZE[n.role] / 2;
  return f.packets.append('circle').attr('class', 'topo-ring').attr('cx', n.x).attr('cy', n.y).attr('r', r).attr('opacity', 0.9)
    .transition().duration(650).ease(easeCubicOut).attr('r', r + 16).attr('opacity', 0)
    .remove()
    .end()
    .catch(() => undefined);
}

type Row = { key: string; text: string };
const rows = (lines: string[]): Row[] => lines.map((text) => ({ key: text, text }));

/** Rewrite the data panel. Rows keep their key, so a moved row slides to its new place. */
function panel(f: Fig, data: Row[], highlight?: string) {
  if (!f.alive()) return;
  const y = (_: Row, i: number) => 18 + i * 16;
  f.svg.select('.topo-panel-lines').selectAll<SVGTextElement, Row>('text')
    .data(data, (d) => d.key)
    .join(
      (enter) => enter.append('text').attr('y', y).attr('opacity', 0).text((d) => d.text)
        .call((e) => e.transition().duration(300).attr('opacity', 1)),
      (update) => update.text((d) => d.text).call((u) => u.transition().duration(600).ease(easeCubicInOut).attr('y', y)),
      (exit) => exit.transition().duration(200).attr('opacity', 0).remove(),
    )
    .classed('is-new', (d) => d.key === highlight);
  f.svg.select('.topo-panel-rule').transition().duration(300).attr('y2', 22 + (Math.max(1, data.length) - 1) * 16);
}

/** Tell listeners (MonitorTerminal.astro) that a Valkey command reached the server. */
const command = (f: Fig, args: string[]) => {
  if (f.alive()) f.svg.node()!.closest('[data-topology]')!.dispatchEvent(new CustomEvent('topo-command', { detail: { args }, bubbles: true }));
};

const status = (f: Fig, text: string) => { if (f.alive()) f.svg.select('.topo-status').text(text); };
const nodeEl = (f: Fig, id: string) => f.svg.select(`[data-node="${id}"]`);
const linkEl = (f: Fig, id: string) => f.svg.select(`[data-link="${id}"]`);

function reset(f: Fig) {
  f.svg.selectAll<SVGGElement, unknown>('.topo-node').classed('is-down', false).classed('is-promoted', false);
  f.svg.selectAll<SVGTextElement, unknown>('.topo-label').each(function () { this.textContent = this.dataset.label ?? ''; });
  f.svg.selectAll('.topo-sub').classed('is-hit', false);
  f.svg.selectAll('.topo-link').classed('is-active', false);
  for (const k of f.layout.links) linkEl(f, k.id).classed('is-hidden', Boolean(k.hidden));
  if (f.layout.panel) {
    f.svg.select('.topo-panel-lines').selectAll('text').interrupt().remove();
    panel(f, rows(f.layout.panel.start ?? f.layout.panel.lines));
  }
  status(f, '');
}

const scenarios: Record<TopologyKind, (f: Fig) => Promise<void>> = {
  async standalone(f) {
    status(f, 'SET user:1000 "Ada"');
    await packet(f, 'client', 'p');
    await pulse(f, 'p');
    status(f, 'OK');
    await packet(f, 'p', 'client', { cls: 'is-reply' });
    await wait(500);
    status(f, 'GET user:1000');
    await packet(f, 'client', 'p');
    status(f, '"Ada"');
    await packet(f, 'p', 'client', { cls: 'is-reply' });
  },

  async replication(f) {
    status(f, 'SET user:1000 "Ada"  →  primary');
    await packet(f, 'client', 'p');
    await pulse(f, 'p');
    status(f, 'The primary streams the write to its replicas');
    await Promise.all([packet(f, 'p', 'r1'), packet(f, 'p', 'r2')]);
    await Promise.all([pulse(f, 'r1'), pulse(f, 'r2')]);
    status(f, 'Replicas hold the same data and can serve reads');
  },

  async sentinel(f) {
    const sentinels = ['s1', 's2', 's3'];
    status(f, 'Sentinels ping the primary');
    for (let i = 0; i < 2 && f.alive(); i++) {
      await Promise.all(sentinels.map((s) => packet(f, s, 'p', { cls: 'is-watch', ms: 550 })));
      await Promise.all(sentinels.map((s) => packet(f, 'p', s, { cls: 'is-reply', ms: 550 })));
    }
    if (!f.alive()) return;
    status(f, 'The primary stops answering');
    nodeEl(f, 'p').classed('is-down', true).select('.topo-label').text('Down');
    await Promise.all(sentinels.map((s) => packet(f, s, 'p', { cls: 'is-watch', lost: true, ms: 550 })));
    status(f, 'Sentinels agree it is down (quorum 2 of 3)');
    await Promise.all([packet(f, 's1', 's2', { cls: 'is-watch' }), packet(f, 's2', 's3', { cls: 'is-watch' }), packet(f, 's3', 's1', { cls: 'is-watch' })]);
    if (!f.alive()) return;
    status(f, 'A replica is promoted to primary');
    for (const id of ['p-r1', 'p-r2', 's1-p', 's2-p', 's3-p']) linkEl(f, id).classed('is-hidden', true);
    nodeEl(f, 'r1').classed('is-promoted', true).select('.topo-label').text('Primary');
    await pulse(f, 'r1');
    linkEl(f, 'r1-r2').classed('is-hidden', false);
    status(f, 'The other replica follows the new primary');
    await packet(f, 'r1', 'r2');
    await wait(1400);
  },

  async cluster(f) {
    const ranges = slotRanges(3);
    for (const key of CLUSTER_KEYS) {
      if (!f.alive()) return;
      const slot = keySlot(key);
      const i = shardOf(slot, ranges);
      status(f, `SET ${key}  →  slot ${slot}  →  primary ${i + 1}`);
      const sub = nodeEl(f, `p${i}`).select('.topo-sub').classed('is-hit', true);
      linkEl(f, `client-p${i}`).classed('is-active', true);
      await packet(f, 'client', `p${i}`);
      await pulse(f, `p${i}`);
      await packet(f, `p${i}`, `r${i}`, { ms: 500 });
      linkEl(f, `client-p${i}`).classed('is-active', false);
      sub.classed('is-hit', false);
      await wait(350);
    }
  },

  async caching(f) {
    const [missGet, set, ...hits] = CACHING_COMMANDS;
    status(f, 'GET product:42  →  (nil), a miss');
    await packet(f, 'app', 'vk');
    command(f, missGet);
    await packet(f, 'vk', 'app', { cls: 'is-reply' });
    status(f, 'Read the row from the database (slow)');
    await packet(f, 'app', 'db', { ms: 1000 });
    await packet(f, 'db', 'app', { cls: 'is-reply', ms: 1000 });
    status(f, 'SET product:42 "{…}" EX 300');
    await packet(f, 'app', 'vk');
    command(f, set);
    await pulse(f, 'vk');
    panel(f, rows(['{"name":"Lamp","price":30}', 'TTL 300 s']), '{"name":"Lamp","price":30}');
    await wait(700);
    for (const hit of hits) {
      if (!f.alive()) return;
      status(f, 'GET product:42  →  hit, served from memory');
      await packet(f, 'app', 'vk', { ms: 450 });
      command(f, hit);
      await packet(f, 'vk', 'app', { cls: 'is-reply', ms: 450 });
    }
  },

  async sessions(f) {
    status(f, 'HSET session:9f2c user 42 csrf t0k3n');
    await packet(f, 'a1', 'vk');
    await pulse(f, 'vk');
    panel(f, rows(['user = 42', 'csrf = t0k3n']));
    status(f, 'EXPIRE session:9f2c 1800');
    await packet(f, 'a1', 'vk', { ms: 500 });
    panel(f, rows(['user = 42', 'csrf = t0k3n', 'TTL 1800 s']), 'TTL 1800 s');
    await wait(600);
    status(f, 'Next request lands on server 2: HGET session:9f2c user');
    await packet(f, 'a2', 'vk');
    status(f, '"42": every app server sees the same session');
    await packet(f, 'vk', 'a2', { cls: 'is-reply' });
    await pulse(f, 'a2');
  },

  async queues(f) {
    for (const [i, w] of [[1, 'w1'], [2, 'w2']] as const) {
      if (!f.alive()) return;
      status(f, `XADD jobs * type email  (job ${i})`);
      await packet(f, 'prod', 'vk');
      panel(f, rows(['1 waiting · 0 pending']));
      status(f, `XREADGROUP GROUP workers ${w} … STREAMS jobs >`);
      await packet(f, 'vk', w);
      panel(f, rows(['0 waiting · 1 pending']), '0 waiting · 1 pending');
      await pulse(f, w);
      status(f, `${w} sends the email, then XACK jobs workers <id>`);
      await packet(f, w, 'vk', { cls: 'is-reply' });
      panel(f, rows(['0 waiting · 0 pending']));
      await wait(400);
    }
  },

  async 'rate-limiting'(f) {
    for (let n = 1; n <= 4 && f.alive(); n++) {
      status(f, `Request ${n}: INCR rate:user:42${n === 1 ? ' + EXPIRE … 60 NX' : ''}`);
      await packet(f, 'client', 'api', { ms: 450 });
      await packet(f, 'api', 'vk', { ms: 450 });
      const over = n > 3;
      panel(f, rows([`${n} of 3 per 60 s`, 'TTL 60 s']), over ? `${n} of 3 per 60 s` : undefined);
      await packet(f, 'vk', 'api', { cls: 'is-reply', ms: 450 });
      status(f, over ? `(integer) ${n} > 3  →  429 Too Many Requests` : `(integer) ${n}  →  allowed`);
      await packet(f, 'api', 'client', { cls: over ? 'is-deny' : 'is-reply', ms: 450 });
      await wait(250);
    }
  },

  async leaderboards(f) {
    const scores: Record<string, number> = { ann: 120, bob: 95, cy: 150 };
    const show = (hi?: string) => panel(f, ranking(scores).map((r, i) => ({ key: r.name, text: `${i + 1}. ${r.name} ${r.score}` })), hi);
    status(f, 'ZADD scores 120 ann 95 bob 150 cy');
    await packet(f, 'app', 'vk');
    show();
    await pulse(f, 'vk');
    await wait(500);
    status(f, 'ZINCRBY scores 30 bob  →  "125"');
    await packet(f, 'app', 'vk');
    scores.bob += 30;
    show('bob');
    await wait(900);
    status(f, 'ZRANGE scores 0 2 REV WITHSCORES');
    await packet(f, 'app', 'vk', { ms: 500 });
    await packet(f, 'vk', 'app', { cls: 'is-reply', ms: 500 });
    status(f, 'ZREVRANK scores bob  →  (integer) 1, second place');
    await packet(f, 'app', 'vk', { ms: 500 });
    await packet(f, 'vk', 'app', { cls: 'is-reply', ms: 500 });
  },

  async messaging(f) {
    status(f, 'PUBLISH chat:room:1 "hello"');
    await packet(f, 'pub', 'vk');
    await pulse(f, 'vk');
    status(f, 'Every subscriber of chat:room:1 gets it at once');
    await Promise.all(['s1', 's2', 's3'].map((s) => packet(f, 'vk', s)));
    await Promise.all(['s1', 's2', 's3'].map((s) => pulse(f, s)));
    status(f, '(integer) 3: the number of subscribers that received it');
    await packet(f, 'vk', 'pub', { cls: 'is-reply' });
  },

  async 'vector-search'(f) {
    status(f, 'Turn the question into an embedding');
    await packet(f, 'app', 'model');
    await packet(f, 'model', 'app', { cls: 'is-reply' });
    status(f, 'FT.SEARCH docs "*=>[KNN 3 @vec $q]"');
    await packet(f, 'app', 'vk');
    await pulse(f, 'vk');
    panel(f, rows(['HNSW · vector + fields', '3 nearest documents']), '3 nearest documents');
    await packet(f, 'vk', 'app', { cls: 'is-reply' });
    status(f, 'Send the question and the documents to the LLM');
    await packet(f, 'app', 'model');
    await pulse(f, 'model');
    status(f, 'Answer grounded in your own data');
    await packet(f, 'model', 'app', { cls: 'is-reply' });
  },
};

export function initTopologies() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const el of document.querySelectorAll<HTMLElement>('[data-topology]:not([data-topo-ready])')) {
    el.dataset.topoReady = '';
    const kind = el.dataset.topology as TopologyKind;
    const l = layout(kind);
    const nodes = new Map(l.nodes.map((n) => [n.id, n]));
    const svg = select(el.querySelector('svg')!) as Fig['svg'];
    let gen = 0;
    const start = async () => {
      const mine = ++gen;
      const f: Fig = { layout: l, svg, packets: svg.select<SVGGElement>('.topo-packets'), node: (id) => nodes.get(id)!, alive: () => mine === gen };
      while (f.alive()) {
        reset(f);
        await wait(400);
        await scenarios[kind](f);
        await wait(1200);
      }
    };
    const stop = () => {
      gen++;
      svg.select('.topo-packets').selectAll('*').interrupt().remove();
    };
    new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0.35 }).observe(el);
  }
}
