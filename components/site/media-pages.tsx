"use client";
import { SiteLink } from "./site-link";

import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "@/components/icons";
import { mediaNavigationPages, mediaPages, type MediaTopic } from "@/lib/media-pages";
import { PageHero, SectionTitle } from "./shared";
import { ResourceNavigation } from "./resource-pages";

export function MediaOverview() {
  return (
    <>
      <PageHero
        title="Media"
        description="Explore the foundation’s articles, photographs, videos and films. Choose a section to discover more."
        compact
      />
      <ResourceNavigation active="media" />
      <section className="section container governance-grid media-overview-grid" aria-label="Media sections">
        {mediaNavigationPages.map(({ id, title, summary }, index) => (
          <article className="governance-card" key={id} aria-labelledby={`media-section-${id}`}>
            <span className="governance-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h2 id={`media-section-${id}`}>{title}</h2>
            <p>{summary}</p>
            <Link className="text-link governance-topic-link" href={`/${id}/`} aria-label={`Explore ${title}`}>
              Explore section <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </section>
    </>
  );
}

export function MediaPoster({ topic }: { topic: MediaTopic }) {
  const page = mediaPages.find((item) => item.id === topic)!;
  return (
    <>
      <section
        className="foundation-poster media-poster"
        data-topic={topic}
        aria-labelledby={`${topic}-title`}
      >
        <img
          src={`/images/media/${page.id}.webp`}
          alt={page.alt}
          width={1536}
          height={1024}
          fetchPriority="high"
        />
        <div className="foundation-poster-shade" aria-hidden="true" />
        <div className="container foundation-poster-inner">
          <div className="foundation-poster-copy">
            <nav aria-label="Breadcrumb">
              <SiteLink href="/">Home</SiteLink>
              <span aria-hidden="true">/</span>
              <Link href="/resources/">Resources</Link>
              <span aria-hidden="true">/</span>
              <Link href="/media/">Media</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{page.title}</span>
            </nav>
            <p className="eyebrow">WELL BEING FOUNDATION · {page.title}</p>
            <h1 id={`${topic}-title`}>{page.headline}</h1>
            <p>{page.summary}</p>
          </div>
        </div>
      </section>
      <nav className="foundation-topic-nav" aria-label="Explore media">
        <div className="container">
          {mediaNavigationPages.map((item) => (
            <SiteLink
              key={item.id}
              href={`/${item.id}/`}
              aria-current={item.id === topic ? "page" : undefined}
            >
              {item.title}
            </SiteLink>
          ))}
        </div>
      </nav>
    </>
  );
}

export function MediaGuide({ topic }: { topic: MediaTopic }) {
  const page = mediaPages.find((item) => item.id === topic)!;
  return (
    <section className="foundation-band">
      <div className="container media-topic-guide">
        <SectionTitle label="GOOD TO KNOW" title={page.guideTitle} />
        <div className="foundation-content-grid">
          {page.points.map((point, index) => (
            <article key={point.title}>
              <span className="foundation-card-number">0{index + 1}</span>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </article>
          ))}
        </div>
        <div className="foundation-contact-strip media-contact-strip">
          <div>
            <MessageCircle size={28} aria-hidden="true" />
            <h2>Have a media enquiry?</h2>
            <p>
              Share the article, image or video title and the information you
              need with the foundation.
            </p>
          </div>
          <SiteLink className="button" href="/contact/">
            Contact the team
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
