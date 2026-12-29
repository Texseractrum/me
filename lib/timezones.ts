const CITY_TIMEZONES: Record<string, string> = {
  "san francisco": "America/Los_Angeles",
  "los angeles": "America/Los_Angeles",
  "palo alto": "America/Los_Angeles",
  "mountain view": "America/Los_Angeles",
  seattle: "America/Los_Angeles",
  "new york": "America/New_York",
  boston: "America/New_York",
  miami: "America/New_York",
  austin: "America/Chicago",
  chicago: "America/Chicago",
  london: "Europe/London",
  dublin: "Europe/Dublin",
  belfast: "Europe/London",
  paris: "Europe/Paris",
  berlin: "Europe/Berlin",
  amsterdam: "Europe/Amsterdam",
  lisbon: "Europe/Lisbon",
  dubai: "Asia/Dubai",
  singapore: "Asia/Singapore",
  tokyo: "Asia/Tokyo",
};

/** Fallback for unlisted cities, only where the country keeps a single main timezone. */
const COUNTRY_TIMEZONES: Record<string, string> = {
  ireland: "Europe/Dublin",
  "united kingdom": "Europe/London",
  france: "Europe/Paris",
  germany: "Europe/Berlin",
  netherlands: "Europe/Amsterdam",
  belgium: "Europe/Brussels",
  switzerland: "Europe/Zurich",
  austria: "Europe/Vienna",
  italy: "Europe/Rome",
  greece: "Europe/Athens",
  poland: "Europe/Warsaw",
  sweden: "Europe/Stockholm",
  denmark: "Europe/Copenhagen",
  norway: "Europe/Oslo",
  "united arab emirates": "Asia/Dubai",
  singapore: "Asia/Singapore",
  japan: "Asia/Tokyo",
};

export function timezoneFor(city?: string | null, country?: string | null) {
  return (
    (city && CITY_TIMEZONES[city.trim().toLowerCase()]) ||
    (country && COUNTRY_TIMEZONES[country.trim().toLowerCase()]) ||
    undefined
  );
}

/** Request time for server components (kept out of render for lint purity). */
export function requestTime() {
  return Date.now();
}
