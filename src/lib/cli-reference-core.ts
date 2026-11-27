// valkey-cli quick reference (kubectl Quick Reference style). The page
// (src/pages/cli.astro) and the test runner (scripts/test-tutorials.mjs) both
// read examples/cli-reference/*.sh through this parser, so every line shown is
// a line that ran against a real server.
//
// File format, one section per file:
//   # title: Connect                 section heading
//   # about: One or two sentences.   intro shown under the heading
//   valkey-cli PING  # comment       a command; a comment after 2+ spaces is shown on the page
//   #=> PONG                         expected output, one line each (exact match)
//   #~> ^PONG$                       expected output as a JavaScript regex (searched, not anchored)
//   #! skip: needs a cluster         not run in CI; its --flags are checked against `valkey-cli --help`
//   #. valkey-cli SET k v            setup: runs before later lines, hidden on the page
// Lines run in order with `sh -c` in /tmp inside the server container, after FLUSHALL.

export interface CliItem {
  cmd: string;
  comment?: string;
  setup: boolean;
  expect: string[];
  match?: string;
  skip?: string;
}
export interface CliSection { slug: string; title: string; about: string; items: CliItem[] }

const COMMENT = /^(.*?\S)\s{2,}# (.*)$/;

export function parseSection(slug: string, text: string): CliSection {
  const section: CliSection = { slug, title: slug, about: '', items: [] };
  const last = (line: string) => {
    const it = section.items.at(-1);
    if (!it) throw new Error(`${slug}: "${line}" comes before any command`);
    return it;
  };
  for (const raw of text.split('\n')) {
    const line = raw.trimEnd();
    if (!line.trim()) continue;
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^# title:\s*(.+)$/))) section.title = m[1];
    else if ((m = line.match(/^# about:\s*(.+)$/))) section.about = m[1];
    else if ((m = line.match(/^#=> ?(.*)$/))) last(line).expect.push(m[1]);
    else if ((m = line.match(/^#~> (.+)$/))) last(line).match = m[1];
    else if ((m = line.match(/^#! skip:\s*(.+)$/))) last(line).skip = m[1];
    else if ((m = line.match(/^#\. (.+)$/))) section.items.push({ cmd: m[1], setup: true, expect: [] });
    else if (line.startsWith('#')) throw new Error(`${slug}: unknown annotation "${line}"`);
    else {
      const c = line.match(COMMENT);
      section.items.push({ cmd: c ? c[1] : line, comment: c?.[2], setup: false, expect: [] });
    }
  }
  return section;
}

/** Shown commands with comments aligned in one column, as on kubectl's page. */
export function renderSection(section: CliSection, maxPad = 58): string {
  const shown = section.items.filter((i) => !i.setup);
  const width = Math.min(maxPad, Math.max(0, ...shown.filter((i) => i.comment).map((i) => i.cmd.length)));
  return shown
    .map((i) => (i.comment ? `${i.cmd.padEnd(Math.max(width, i.cmd.length))}  # ${i.comment}` : i.cmd))
    .join('\n');
}

/** Does output satisfy the item's expectation? (No expectation: any output.) */
export function checkOutput(item: CliItem, output: string): boolean {
  if (item.expect.length) return output.replace(/\n+$/, '') === item.expect.join('\n');
  if (item.match) return new RegExp(item.match).test(output.trim());
  return true;
}

/** valkey-cli options used in a command line, e.g. ["--cluster", "-c"]. Other programs in a pipeline are ignored. */
export function flagsOf(cmd: string): string[] {
  return cmd
    .split(/\|\||&&|[|;]/)
    .map((part) => part.trim().replace(/^(\w+=\S+\s+)+/, ''))
    .filter((part) => /^valkey-cli(\s|$)/.test(part))
    // Options end at the command name (written in capitals: GET, CLUSTER INFO);
    // later tokens such as LRANGE's -1 are command arguments.
    .flatMap((part) => {
      const tokens = part.split(/\s+/).slice(1);
      const end = tokens.findIndex((t) => /^[A-Z][A-Z.]*$/.test(t));
      return (end < 0 ? tokens : tokens.slice(0, end)).filter((t) => /^--?[a-zA-Z0-9][a-zA-Z0-9-]*$/.test(t));
    });
}
