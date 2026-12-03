// Hero terminal on the home page: parse valkey-cli transcripts
// (examples/home/*.cli, replayed in CI by scripts/test-tutorials.mjs) into
// scenes the animation types out. Pure code: scripts/terminal-core.test.ts.

export type Step = { prompt: string; cmd: string; out: string[] };

const PROMPT = /^(\S+:\d+>) /;

/** Same rules as scripts/test-tutorials.mjs: a prompt line starts a step, other lines are its output. */
export function parseTranscript(text: string): Step[] {
  const steps: Step[] = [];
  for (const line of text.replace(/\n+$/, '').split('\n')) {
    const m = PROMPT.exec(line);
    if (m) steps.push({ prompt: m[1], cmd: line.slice(m[0].length), out: [] });
    else if (steps.length) steps[steps.length - 1].out.push(line);
    else throw new Error(`Output before the first prompt: ${line}`);
  }
  return steps;
}

/** Lines a scene takes in the terminal (command lines plus output lines). */
export const sceneLines = (steps: Step[]) => steps.reduce((n, s) => n + 1 + s.out.length, 0);

/** Typing delay per character: steady with a little jitter, so it reads as typed. */
export const typingDelay = (i: number) => 32 + ((i * 7919) % 5) * 9;
