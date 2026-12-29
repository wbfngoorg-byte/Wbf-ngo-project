"use client";
import { SiteLink } from "./site-link";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, CalendarDays, MapPin } from "@/components/icons";
import { niceDate } from "@/lib/content";
import { useSite } from "./context";
import { FocusCarousel } from "./focus-carousel";
import { StoriesMotion } from "./stories-motion";
import { HappyInterns } from "./happy-interns";
import { HomeNotice } from "./home-notice";
import {
  ButtonLink,
  SectionTitle,
  ProgramGrid,
  StoryCards,
  CTABand,
} from "./shared";

const pathways = [
  { value: "volunteer", label: "Give my time", href: "/become-a-volunteer/" },
  {
    value: "internship",
    label: "Build experience through an internship",
    href: "/volunteering-internships/",
  },
  {
    value: "partner",
    label: "Partner with the foundation",
    href: "/csr-partnerships/",
  },
  { value: "support", label: "Support the work", href: "/donate/" },
];

const bannerPhotos = [
  { image: "/images/home-community-pexels.jpg", width: 4608, height: 3072, alt: "A woman holding a young child among women and children at a gathering" },
  { image: "/images/home-sewing-pexels.jpg", width: 5472, height: 3648, alt: "A woman in a red sari seated at a sewing machine" },
];

export function Home() {
  const { content, organization: o, user } = useSite();
  const [pathway, setPathway] = useState(pathways[0].value);
  const [bannerIndex, setBannerIndex] = useState(0);
  useEffect(() => {
    // Start independently of image load events, which can precede hydration
    // when a banner photo is already cached.
    const timer = window.setInterval(() => {
      if (!document.hidden) setBannerIndex((index) => (index + 1) % bannerPhotos.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);
  const programs = content.filter((x) => x.kind === "program");
  const posts = content.filter((x) => x.kind === "post").slice(0, 3);
  const events = content
    .filter(
      (x) => x.kind === "event" && new Date(x.data.end).getTime() > Date.now(),
    )
    .sort(
      (a, b) =>
        new Date(a.data.start).getTime() - new Date(b.data.start).getTime(),
    )
    .slice(0, 2);
  const selectedPath = pathways.find((x) => x.value === pathway)!;
  const hero = {
    title: o.heroTitle || "Empowering communities.\nFor a brighter tomorrow.",
    text:
      o.heroText ||
      "Together, we create opportunities for people to learn, thrive and build a better future.",
    link: "/our-work/",
    action: "Explore our work",
  };
  return (
    <>
      <section
        className="portal-hero"
        aria-label="Welcome to WBF"
        aria-roledescription="carousel"
        data-banner-slide={bannerIndex}
      >
        <div className="portal-hero-stage">
          {bannerPhotos.map((photo, index) => <img
            key={photo.image}
            className={"hero-photo portal-hero-photo portal-carousel-photo" + (bannerIndex === index ? " is-active" : "")}
            src={photo.image}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            aria-hidden={bannerIndex !== index}
            fetchPriority={index === 0 ? "high" : "auto"}
            loading="eager"
            decoding={index === 0 ? "auto" : "async"}
          />)}
          <div className="container portal-hero-inner">
            <div className="portal-hero-copy">
              <h1>{hero.title}</h1>
              <p className="portal-hero-description">{hero.text}</p>
              <div className="portal-hero-actions">
                <ButtonLink href={hero.link} light>
                  {hero.action}
                </ButtonLink>
                <SiteLink
                  className="portal-hero-secondary"
                  href="/become-a-volunteer/"
                >
                  Become a volunteer <ArrowRight size={17} />
                </SiteLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HomeNotice text={o.homeNoticeText} enabled={o.homeNoticeEnabled === true} />

      <section
        className="portal-intro section"
        aria-label="About the foundation"
      >
        <div className="container">
          <article className="portal-intro-card">
            <img
              className="portal-intro-group-photo"
              src="/images/foundation/fellowship-group.jpeg"
              width={1600}
              height={1200}
              alt="Fellowship participants holding certificates together on stage"
              loading="lazy"
            />
            <div>
              <p className="eyebrow">WELL BEING FOUNDATION</p>
              <h2>Opportunity begins with people.</h2>
              <p>{o.about}</p>
              <SiteLink className="text-link" href="/about/">
                Get to know us <ArrowUpRight size={18} />
              </SiteLink>
            </div>
          </article>
          <article className="portal-intro-card portal-intro-reverse">
            <img
              className="portal-intro-group-photo"
              src="/images/foundation/team-meeting.jpeg"
              width={1600}
              height={1200}
              alt="A group meeting around a table at the Well Being Foundation office"
              loading="lazy"
            />
            <div>
              <p className="eyebrow">OUR SHARED PURPOSE</p>
              <h2>Working together. Moving forward.</h2>
              <p>{o.mission}</p>
              <SiteLink className="text-link" href="/our-approach/">
                How we work <ArrowUpRight size={18} />
              </SiteLink>
            </div>
          </article>
        </div>
      </section>

      <section
        className="section container portal-opportunities"
        aria-label="Ways to participate and upcoming events"
      >
        <article className="portal-feature-card portal-opportunity-card">
          <header className="portal-opportunity-heading">
            <p className="eyebrow">YOUR SKILLS CAN MAKE A DIFFERENCE</p>
            <h2>A place for you.</h2>
          </header>
          <p className="portal-opportunity-description">
            A purpose we share. Bring your time, experience and ideas.
            Find a way to contribute to your community.
          </p>
          <figure className="portal-opportunity-media">
            <img
              className="portal-opportunity-photo"
              src="/images/foundation/community-celebration.jpeg"
              width={1600}
              height={1200}
              alt="Children and adults gathered beneath colourful balloons at a Christmas celebration"
              loading="lazy"
            />
          </figure>
          <footer className="portal-opportunity-footer">
            <ButtonLink href="/get-involved/">Find your opportunity</ButtonLink>
          </footer>
        </article>
        <aside className="portal-events portal-opportunity-card">
          <header className="portal-opportunity-heading">
            <p className="eyebrow">EVENTS &amp; COMMUNITY</p>
            <h2>Coming together</h2>
          </header>
          <p className="portal-opportunity-description">
            {events.length
              ? "Discover upcoming activities and opportunities to connect with our community."
              : "New activities will appear here when dates are confirmed. Explore past events to see how communities come together."}
          </p>
          {events.length ? (
            <div className="portal-event-grid">
              {events.map((e) => (
                <SiteLink
                  key={e.id}
                  href={`/events/${e.slug}/`}
                  className="portal-event-card"
                >
                  <span className="portal-event-label">COMMUNITY EVENT</span>
                  <h3>{e.title}</h3>
                  <p>
                    <CalendarDays size={15} />
                    <time dateTime={e.data.start}>
                      {niceDate(e.data.start)}
                    </time>
                  </p>
                  <p>
                    <MapPin size={15} />
                    {e.data.location}
                  </p>
                  <span className="text-link">
                    View event <ArrowRight size={16} />
                  </span>
                </SiteLink>
              ))}
            </div>
          ) : (
            <figure className="portal-opportunity-media">
              <img
                className="portal-events-photo"
                src="/images/foundation/community-gathering.jpeg"
                alt="Participants seated together at a community gathering"
                width={1600}
                height={1068}
                loading="lazy"
              />
            </figure>
          )}
          <footer className="portal-opportunity-footer">
            <ButtonLink href="/events/">Explore all events</ButtonLink>
          </footer>
        </aside>
      </section>

      <section className="section portal-principles">
        <div className="container">
          <div className="portal-section-heading">
            <p className="eyebrow">BUILDING STRONGER COMMUNITIES</p>
            <h2>People at the heart of progress.</h2>
          </div>
          <div className="portal-principle-grid">
            {[
              [
                "01",
                "Community-led",
                "Listen to local priorities and work alongside the people involved.",
              ],
              [
                "02",
                "Opportunity-focused",
                "Connect learning, health and practical skills with everyday possibilities.",
              ],
              [
                "03",
                "Working together",
                "Bring communities, volunteers and partners around a shared purpose.",
              ],
            ].map(([number, title, copy]) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <ButtonLink href="/our-approach/">Explore our approach</ButtonLink>
        </div>
      </section>

      <section
        className="portal-discovery section"
        aria-label="Find your next step"
      >
        <div className="container">
          <SectionTitle
            label="FIND YOUR WAY"
            title="Your next step starts here."
            description="Explore a focus area, contribute your time, or find the right opportunity for you."
            link="View careers"
            href="/careers/"
          />
          <div className="portal-discovery-grid">
            <article className="portal-discovery-card">
              <p className="eyebrow">I WANT TO EXPLORE</p>
              <h3>Upskilling</h3>
              <img
                src="/images/solar-training.jpeg"
                alt="Participants learning solar panel installation during a Well Being Foundation skills training session"
                width={1448}
                height={1086}
                loading="lazy"
                decoding="async"
              />
              <p>
                Education, skills, health and five more connected areas of
                community work.
              </p>
              <ButtonLink href="/our-work/">Find a focus area</ButtonLink>
            </article>
            <article className="portal-discovery-card">
              <p className="eyebrow">I WANT TO CONTRIBUTE</p>
              <h3>My time &amp; skills</h3>
              <img
                src="/images/foundation/volunteer-team.jpeg"
                width={1600}
                height={1200}
                alt="Five people standing together outdoors beneath trees"
                loading="lazy"
              />
              <p>
                Explore volunteering, internships and partnerships with the
                foundation.
              </p>
              <ButtonLink href="/get-involved/">
                Explore opportunities
              </ButtonLink>
            </article>
            <article className="portal-pathfinder">
              <p className="eyebrow">A LITTLE GUIDANCE</p>
              <h3>
                Not sure
                <br />
                where to begin?
              </h3>
              <p>
                Choose what interests you. We’ll point you towards the right
                place.
              </p>
              <label htmlFor="wbf-interest">
                How would you like to take part?
              </label>
              <select
                id="wbf-interest"
                value={pathway}
                onChange={(e) => setPathway(e.target.value)}
              >
                {pathways.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
              <ButtonLink href={selectedPath.href} light>
                Explore this option
              </ButtonLink>
              <SiteLink className="portal-pathfinder-contact" href="/contact/">
                Or speak with our team <ArrowRight size={16} />
              </SiteLink>
            </article>
          </div>
        </div>
      </section>

      <section className="section container portal-programmes" id="our-purpose">
        <SectionTitle
          label="EIGHT CONNECTED FOCUS AREAS"
          title="Many paths. One shared purpose."
          description="Practical work that connects learning, well-being, rights and the environment."
          link="View all focus areas"
          href="/our-work/"
        />
        <FocusCarousel><ProgramGrid items={programs} photographic /></FocusCarousel>
      </section>

      <section className="portal-account-band">
        <div className="container">
          <div>
            <p className="eyebrow">STAY CONNECTED TO YOUR JOURNEY</p>
            <h2>
              Your community.
              <br />
              Your next chapter.
            </h2>
            <p>
              Keep track of your applications and contributions, and stay
              connected with the foundation.
            </p>
          </div>
          <div className="portal-account-panel">
            <h3>{user ? "Welcome back." : "Start with a simple step."}</h3>
            <p>
              {user
                ? "Visit your account to follow your applications and updates."
                : "Create your account to start your journey with WBF."}
            </p>
            <ButtonLink href={user ? "/user/" : "/register/"} light>
              {user ? "Open my dashboard" : "Join the WBF community"}
            </ButtonLink>
            {!user && (
              <SiteLink href="/login/">
                Already a member? Sign in <ArrowRight size={16} />
              </SiteLink>
            )}
          </div>
        </div>
      </section>

      <HappyInterns />
      <StoriesMotion />
      <section className="section container portal-stories">
        <SectionTitle
          label="NEWS & STORIES"
          title="From our community."
          description="Read about the work, activities and people connected with the foundation."
          link="All stories"
          href="/blog/"
        />
        <StoryCards items={posts} editorial />
      </section>
      <CTABand />
    </>
  );
}
