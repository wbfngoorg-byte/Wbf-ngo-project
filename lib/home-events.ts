import type { Entry } from "./content";

export function homeEventDate(entry: Entry): string {
  return Number.isFinite(Date.parse(entry.data.start)) ? entry.data.start : entry.data.end;
}

export function selectHomeEvents(content: Entry[], now: number) {
  const dated = content.filter((entry) => entry.kind === "event" && entry.status === "published" && Number.isFinite(Date.parse(homeEventDate(entry))));
  const end = (entry: Entry) => Number.isFinite(Date.parse(entry.data.end)) ? Date.parse(entry.data.end) : Date.parse(homeEventDate(entry));
  const upcoming = dated.filter((entry) => end(entry) >= now).sort((a, b) => Date.parse(homeEventDate(a)) - Date.parse(homeEventDate(b)));
  const recent = dated.filter((entry) => end(entry) < now).sort((a, b) => Date.parse(homeEventDate(b)) - Date.parse(homeEventDate(a)));
  return [...upcoming, ...recent].slice(0, 3).map((entry) => ({
    entry,
    date: homeEventDate(entry),
    label: end(entry) < now ? "Recent event" : Date.parse(homeEventDate(entry)) <= now ? "Ongoing event" : "Upcoming event",
  }));
}
