"use client";

import { ArrowRight, CalendarDays } from "@/components/icons";
import { SiteLink } from "./site-link";

export function HomeEvents() {
  return (
    <div className="container home-events-shortcut" id="upcoming-events">
      <SiteLink className="home-events-shortcut-link" href="/events/">
        <CalendarDays size={21} aria-hidden="true" />
        <span>Upcoming Events</span>
        <ArrowRight size={19} aria-hidden="true" />
      </SiteLink>
    </div>
  );
}
