"use client";
import { SiteLink } from "./site-link";


import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Lightbulb,
  TrendingUp,
  FileText,
} from "@/components/icons";
import { foundationLinks, foundationPages } from "@/lib/foundation-pages";
import { useSite } from "./context";
import { TeamPartners } from "./team-partners";

const referenceMembers = [
  {
    slug: "saad-khan",
    name: "Saad Khan",
    role: "Finance Director",
    image: "/images/team-reference/saad-khan-portrait.png",
  },
  {
    slug: "farha-naaz",
    name: "Farha Naaz",
    role: "COO",
    image: "/images/team-reference/farha-naaz.jpg",
  },
  {
    slug: "shivam-mehrotra",
    name: "Shivam Mehrotra",
    role: "CEO",
    image: "/images/team-reference/shivam-mehrotra.jpg",
  },
  {
    slug: "utkarsh-sharma",
    name: "Utkarsh Sharma",
    role: "Director of Operations",
    image: "/images/utkarsh-sharma.png",
  },
];

const explore = [
  {
    title: "About Us",
    href: "/about/",
    icon: Building2,
    text: "Discover the foundation’s story and the values that guide its work.",
  },
  {
    title: "Our Approach",
    href: "/our-approach/",
    icon: Lightbulb,
    text: "Learn how community priorities shape our programmes.",
  },
  {
    title: "Our Impact",
    href: "/our-impact/",
    icon: TrendingUp,
    text: "Explore programme updates and the foundation’s progress.",
  },
  {
    title: "Profile",
    href: "/profile/",
    icon: FileText,
    text: "Find our organization profile, background and contact information.",
  },
];

export function CoreTeam() {
  const { content } = useSite();
  const current = content.filter((entry) => entry.kind === "team");
  const members = current
    .map((entry) => {
      const reference = referenceMembers.find(
        (person) => person.slug === entry.slug,
      );
      return {
        id: entry.id,
        name: entry.title,
        role: entry.summary || reference?.role || "Team member",
        image:
          reference &&
          (!entry.image || entry.image === `/images/${entry.slug}.jpeg` ||
            (entry.slug === "saad-khan" && entry.image === "/images/team-reference/saad-khan.jpeg"))
            ? reference.image
            : entry.image || "",
        order: reference
          ? referenceMembers.indexOf(reference)
          : referenceMembers.length,
      };
    })
    .sort((a, b) => a.order - b.order);

  return (
    <div className="core-team-page people-reference-page">
      <section className="people-hero" aria-labelledby="core-team-title">
        <img
          className="people-hero-image"
          src="/images/team-reference/team-banner.jpeg"
          alt="Well Being Foundation team at the Celebrating Womanhood event"
          width={1136}
          height={638}
          fetchPriority="high"
        />
        <div className="people-hero-copy">
          <p className="people-hero-kicker">Well Being Foundation · Our People</p>
          <h1 id="core-team-title">
            <span className="people-hero-prefix">We are the</span>
            <span className="people-hero-word">Team</span>
          </h1>
          <p className="people-hero-description">
            Different strengths. One shared purpose. Meet the people turning
            care into action for our communities.
          </p>
        </div>
        <div className="people-hero-footer">
          <a href="#people-directory" className="people-hero-link">
            Meet our people <ArrowRight size={20} aria-hidden="true" />
          </a>
          <span className="people-hero-note">Together, we make a difference.</span>
        </div>
      </section>
      <div className="people-width">
        <section className="people-intro" aria-labelledby="people-intro-title">
          <h2 id="people-intro-title">{foundationPages.people.title}</h2>
          <p>
            {foundationPages.people.description} Together, our team connects
            community programmes, partnerships and everyday support.
          </p>
        </section>

        <section
          id="people-directory"
          className="core-team-directory people-leadership"
          aria-label="Leadership team"
        >
          {members.map((person) => (
            <article className="people-member" key={person.id}>
              <div className="people-member-photo">
                {person.image ? (
                  <img
                    src={person.image}
                    alt={person.name}
                    width={600}
                    height={600}
                    loading="lazy"
                  />
                ) : (
                  <span aria-hidden="true">
                    {person.name
                      .split(/\s+/)
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                )}
              </div>
              <div className="people-member-info">
                <h2>{person.name}</h2>
                <p>{person.role}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="people-info-grid" aria-label="How our team works">
          <article>
            <h2>Team Focus</h2>
            <p>
              Supporting community programmes, building partnerships and keeping
              day-to-day work moving.
            </p>
          </article>
          <article>
            <h2>Public Trust</h2>
            <p>
              Find the foundation’s published policies, credentials and reports
              to learn more about its work.
            </p>
          </article>
          <article>
            <h2>Explore</h2>
            <p>Get to know the ideas and programmes behind our work.</p>
            <div className="people-actions">
              <Link href="/our-approach/">Approach</Link>
              <Link href="/our-impact/">Impact</Link>
            </div>
          </article>
        </section>

        <section className="people-roster" aria-label="Full core team roster">
          <img
            src="/images/team-reference/team-roster.png"
            alt="Well Being Foundation core team"
            width={1524}
            height={1176}
            loading="lazy"
          />
        </section>

        <section
          className="people-explore"
          aria-labelledby="people-explore-title"
        >
          <p className="people-eyebrow">Learn More</p>
          <h2 id="people-explore-title">About Well Being Foundation</h2>
          <p>
            Discover our purpose, our work and the people who make it possible.
          </p>
          <div className="people-explore-grid">
            {explore.map(({ title, href, icon: Icon, text }) => (
              <SiteLink href={href} key={href}>
                <Icon size={28} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
                <ArrowRight size={17} aria-hidden="true" />
              </SiteLink>
            ))}
          </div>
        </section>
      </div>
      <nav
        className="foundation-topic-nav people-topic-nav"
        aria-label="Explore the foundation"
      >
        <div className="people-width">
          {foundationLinks.map(([label, href]) => (
            <SiteLink
              key={href}
              href={href}
              aria-current={href === "/our-team/" ? "page" : undefined}
            >
              {label}
            </SiteLink>
          ))}
        </div>
      </nav>
      <TeamPartners />
    </div>
  );
}
