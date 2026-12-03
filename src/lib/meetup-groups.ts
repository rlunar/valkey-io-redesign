// Display helpers for the meetup group list (src/components/MeetupGroups.astro).
// The data comes from scripts/import-meetup-groups.mjs.
export type MeetupGroup = {
  slug: string; name: string; place: string; city: string; area: string; country: string;
  region: string; members: number; founded: string; upcoming: boolean; url: string;
};

const REGION_ORDER = ['North America', 'Europe', 'Asia'];

/** Regions in a fixed order (unknown ones last, alphabetically), groups inside each by city. */
export function groupByRegion<T extends { city: string; region: string }>(groups: T[]): { region: string; groups: T[] }[] {
  const rank = (r: string) => (REGION_ORDER.indexOf(r) + 1 || 99);
  const regions = [...new Set(groups.map((g) => g.region))].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  return regions.map((region) => ({ region, groups: groups.filter((g) => g.region === region).sort((a, b) => a.city.localeCompare(b.city, 'en')) }));
}
