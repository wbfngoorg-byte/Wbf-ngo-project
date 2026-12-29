"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, MapPin } from "@/components/icons";
import { niceDate, type Entry } from "@/lib/content";
import { eventMatchesView } from "@/lib/event-pages";
import { SiteLink } from "./site-link";

function eventDate(event: Entry) {
  return Number.isFinite(Date.parse(event.data.start)) ? event.data.start : event.data.end;
}

export function HomeEvents({ content, now: suppliedNow }: { content: Entry[]; now?: number }) {
  const [clock, setClock] = useState(() => suppliedNow ?? Date.now());
  const now = suppliedNow ?? clock;
  useEffect(() => {
    if (suppliedNow !== undefined) return;
    const timer = window.setInterval(() => setClock(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, [suppliedNow]);
  const published = content.filter((entry) => entry.status === "published");
  const upcoming = published
    .filter((entry) => eventMatchesView(entry, "Upcoming Events", now))
    .sort((a, b) => Date.parse(eventDate(a)) - Date.parse(eventDate(b)))
    .slice(0, 3);
  const recent = upcoming.length ? [] : published
    .filter((entry) => eventMatchesView(entry, "Past Events", now))
    .sort((a, b) => Date.parse(b.data.end || b.data.start) - Date.parse(a.data.end || a.data.start))
    .slice(0, 3);

  return (
    <section className="home-events section container" aria-labelledby="home-events-title" id="upcoming-events">
      <header className="home-events-heading">
        <div>
          <p className="eyebrow">EVENTS &amp; COMMUNITY</p>
          <h2 id="home-events-title">Upcoming Events</h2>
          <p>Meet, learn and make a difference together. Find your next opportunity to join us.</p>
        </div>
        <SiteLink className="button" href="/upcoming-events/">View all upcoming events <ArrowRight size={17} aria-hidden="true" /></SiteLink>
      </header>

      {!upcoming.length && (
        <div className="home-events-empty">
          <img src="/images/foundation/community-gathering.jpeg" alt="Participants gathered for a community event" width={1600} height={1068} loading="lazy" decoding="async" />
          <div>
            <span className="home-events-calendar" aria-hidden="true"><CalendarDays size={28} /></span>
            <h3>New dates will be announced here.</h3>
            <p>Our next events are being planned. Check back for confirmed dates, venues and ways to take part.</p>
            <SiteLink className="text-link" href="/contact/">Ask about upcoming activities <ArrowRight size={17} aria-hidden="true" /></SiteLink>
          </div>
        </div>
      )}

      {recent.length > 0 && (
        <div className="home-events-recent-heading">
          <h3>Recent events</h3>
          <SiteLink className="text-link" href="/past-events/">Explore past events <ArrowRight size={17} aria-hidden="true" /></SiteLink>
        </div>
      )}

      {(upcoming.length > 0 || recent.length > 0) && (
        <div className="home-events-grid" aria-label={upcoming.length ? "Upcoming and ongoing events" : "Recent past events"}>
          {(upcoming.length ? upcoming : recent).map((event) => {
            const date = eventDate(event);
            const past = !upcoming.length;
            const ongoing = !past && Date.parse(event.data.start) <= now;
            return (
              <article className="home-event" key={event.id}>
                <SiteLink className="home-event-link" href={`/events/${event.slug}/`}>
                  <div className="home-event-media">
                    <img src={event.image || "/images/foundation/community-gathering.jpeg"} alt="" width={640} height={400} loading="lazy" decoding="async" />
                    <span className="home-event-status" data-past={past}>{past ? "Past event" : ongoing ? "Ongoing" : "Upcoming"}</span>
                  </div>
                  <div className="home-event-body">
                    <p className="home-event-date"><CalendarDays size={16} aria-hidden="true" /><time dateTime={date}>{niceDate(date)}</time></p>
                    <h3>{event.title}</h3>
                    {event.summary && <p className="home-event-summary">{event.summary}</p>}
                    <p className="home-event-location"><MapPin size={16} aria-hidden="true" /><span>{event.data.location || "Venue to be announced"}</span></p>
                    <span className="home-event-action">View event details <ArrowRight size={17} aria-hidden="true" /></span>
                  </div>
                </SiteLink>
              </article>
            );
          })}
        </div>
      )}

      <div className="home-events-volunteer">
        <div><h3>A place for you.</h3><p>Bring your time, skills and ideas to our community.</p></div>
        <SiteLink className="button secondary" href="/get-involved/">Find your opportunity <ArrowRight size={17} aria-hidden="true" /></SiteLink>
      </div>
    </section>
  );
}
