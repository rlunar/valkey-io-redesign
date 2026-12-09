// Where each Valkey meetup group meets, as [longitude, latitude] of its metro area.
// ocgroups.dev only gives the place name, so the coordinates live here. A group
// missing from this table fails the build (and scripts/meetup-groups.test.mjs),
// so a new group cannot show up in the list without a dot on the map.
export const MEETUP_COORDS: Record<string, [number, number]> = {
  'valkey-india-blr': [77.59, 12.97],   // Bengaluru
  'valkey-india-maa': [80.27, 13.08],   // Chennai
  'valkey-india-del': [77.1, 28.55],    // Delhi / Gurgaon
  'valkey-india-hyd': [78.47, 17.38],   // Hyderabad
  'valkey-india-pnq': [73.86, 18.52],   // Pune
  'valkey-uk-lhr': [-0.13, 51.51],      // Greater London
  'valkey-usa-sfo': [-122.2, 37.7],     // Bay Area
  'valkey-usa-jfk': [-74.0, 40.71],     // New York City
  'valkey-usa-rdu': [-78.86, 35.89],    // Research Triangle Park
  'valkey-usa-sea': [-122.33, 47.61],   // Seattle
};

export function coordsFor(slug: string): [number, number] {
  const c = MEETUP_COORDS[slug];
  if (!c) throw new Error(`No coordinates for meetup group "${slug}": add it to src/lib/meetup-coords.ts`);
  return c;
}
