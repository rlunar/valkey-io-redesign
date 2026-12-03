// Parsers for the Valkey meetup groups on https://ocgroups.dev/valkey (CNCF
// Open Community Groups, which the Valkey Meetup Charter uses). Used by
// scripts/import-meetup-groups.mjs; tests in scripts/meetup-groups.test.mjs.
// Pure functions over HTML text, no network.

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&#38;/g, '&');
const text = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

/** The ocgroups region label is not always a continent (Delhi is filed under "Valkey Meetups"), so derive it from the country first. */
export const REGION_BY_COUNTRY = {
  India: 'Asia',
  UK: 'Europe',
  USA: 'North America',
};

/** Group slugs listed on the explore page, in page order, without duplicates. */
export function parseGroupSlugs(exploreHtml) {
  return [...new Set([...exploreHtml.matchAll(/href="\/valkey\/group\/([a-z0-9-]+)"/g)].map((m) => m[1]))];
}

/** The community page's own totals: { groups, members, events, attendees }. */
export function parseTotals(communityHtml) {
  const tokens = text(communityHtml.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '')).split(' ');
  const after = (label) => {
    const i = tokens.indexOf(label);
    const n = Number(tokens[i + 1]);
    if (i === -1 || !Number.isInteger(n)) throw new Error(`ocgroups community page: no number after "${label}"`);
    return n;
  };
  return { groups: after('Groups'), members: after('Members'), events: after('Events'), attendees: after('Attendees') };
}

/** "Valkey Greater London, England, UK" -> { place, city, area, country }. */
export function splitName(name) {
  const place = name.replace(/^Valkey\s+/, '');
  const parts = place.split(',').map((p) => p.trim());
  return { place, city: parts[0], area: parts.slice(1).join(', '), country: parts.at(-1) };
}

/** One group page -> its card data. Throws when a field is missing, so a layout change fails the import instead of publishing blanks. */
export function parseGroupPage(html, slug) {
  const need = (what, m) => {
    if (!m) throw new Error(`ocgroups group ${slug}: cannot find ${what}`);
    return m[1];
  };
  const name = decode(need('title', /property="og:title" content="([^"]*)"/.exec(html))).trim();
  const members = Number(need('member count', /<span class="text-sm">(\d+) members?<\/span>/.exec(html)));
  const founded = text(need('founded date', /icon-date"><\/div>\s*<span class="text-sm">([^<]+)<\/span>/.exec(html)));
  const ocgRegion = text(need('region', /<span class="[^"]*">\s*([^<]+?)\s*<\/span>\s*<h1/.exec(html)));
  const { place, city, area, country } = splitName(name);
  return {
    slug,
    name,
    place,
    city,
    area,
    country,
    region: REGION_BY_COUNTRY[country] ?? ocgRegion,
    members,
    founded,
    upcoming: !html.includes('No upcoming events scheduled'),
    url: `https://ocgroups.dev/valkey/group/${slug}`,
  };
}
