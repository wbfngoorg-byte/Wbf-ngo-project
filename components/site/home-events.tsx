"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, MapPin } from "@/components/icons";
import type { Entry } from "@/lib/content";
import { selectHomeEvents } from "@/lib/home-events";
import { SiteLink } from "./site-link";

const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "Asia/Kolkata" });
const dayFormat = new Intl.DateTimeFormat("en-US", { day: "numeric", timeZone: "Asia/Kolkata" });
const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "Asia/Kolkata" });
const timeFormat = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });

export function HomeEvents({ content }: { content: Entry[] }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);
  const events = selectHomeEvents(content, now);

  return (
    <section className="home-event-digest" aria-labelledby="home-event-digest-title" id="upcoming-events">
      <div className="home-event-digest__inner">
        <header className="home-event-digest__heading">
          <span className="home-event-digest__badge"><span aria-hidden="true" />Events</span>
          <h2 id="home-event-digest-title">Recent <span>Events</span></h2>
          <div className="home-event-digest__divider" aria-hidden="true"><i /><span /><i /></div>
          <p>Explore upcoming programs and recent events from the Well Being Foundation community.</p>
        </header>
        {events.length ? (
          <ul className="home-event-digest__list" aria-label="Upcoming programs and recent events">
            {events.map(({ entry, date, label }) => {
              const scheduled = new Date(date);
              return (
                <li key={entry.id}>
                  <SiteLink className="home-event-digest__row" href={`/events/${entry.slug}/`}>
                    <time className="home-event-digest__date" dateTime={date} aria-label={dateFormat.format(scheduled)}>
                      <span>{monthFormat.format(scheduled)}</span>
                      <strong>{dayFormat.format(scheduled)}</strong>
                    </time>
                    <div className="home-event-digest__details">
                      <h3>{entry.title}</h3>
                      <div className="home-event-digest__meta">
                        <span><MapPin size={15} aria-hidden="true" />{entry.data.location || "Venue to be announced"}</span>
                        <span><CalendarDays size={15} aria-hidden="true" />{label} · {dateFormat.format(scheduled)}{date.includes("T") && ` · ${timeFormat.format(scheduled)}`}</span>
                      </div>
                    </div>
                  </SiteLink>
                </li>
              );
            })}
          </ul>
        ) : <p className="home-event-digest__empty">Event updates will appear here when published.</p>}
        <SiteLink className="home-event-digest__all" href="/events/">View All Events <ArrowRight size={20} aria-hidden="true" /></SiteLink>
      </div>
    </section>
  );
}
