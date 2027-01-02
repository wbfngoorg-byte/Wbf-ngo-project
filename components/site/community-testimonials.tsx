"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "@/components/icons";
import { communityTestimonials, googleReviewsUrl, type CommunityTestimonial } from "@/lib/testimonials";
import { SiteLink } from "./site-link";

function ReviewCard({ review, preview }: { review: CommunityTestimonial; preview: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const text = review.paragraphs.join("\n\n");
  const long = text.length > 300;
  const short = `${text.slice(0, 260).replace(/\s+\S*$/, "")}…`;
  const initials = review.name.trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join("");
  const quoteId = `${preview ? "home" : "page"}-review-${review.id}`;

  return (
    <article className="community-review" data-review={review.id}>
      <header className="community-review-person">
        <span className="community-review-avatar" aria-hidden="true">{initials}</span>
        <div>
          <h3>{review.name}</h3>
          <span className="community-review-source">Google review</span>
        </div>
        <span className="community-review-mark" aria-hidden="true">“</span>
      </header>
      <div className="community-review-meta">
        <span className="community-review-stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: 5 }, (_, index) => (
            <span key={index} className={index < review.rating ? "is-filled" : ""} aria-hidden="true">★</span>
          ))}
        </span>
        {review.excerpt && <span className="community-review-excerpt">Review excerpt</span>}
      </div>
      <blockquote id={quoteId}>
        {(long && !expanded ? [short] : review.paragraphs).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </blockquote>
      {long && (
        <button
          type="button"
          className="community-review-expand"
          aria-expanded={expanded}
          aria-controls={quoteId}
          aria-label={`${expanded ? "Show less" : "Read more"} from ${review.name}`}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? "Show less" : "Read more"}
          <ChevronDown size={16} aria-hidden="true" />
        </button>
      )}
    </article>
  );
}

export function CommunityTestimonials({ preview = false }: { preview?: boolean }) {
  const reviews = preview ? communityTestimonials.slice(0, 3) : communityTestimonials;
  return (
    <div className={`community-reviews${preview ? " is-preview" : ""}`}>
      <div className="community-reviews-heading">
        <div>
          <p className="eyebrow">VOICES OF OUR COMMUNITY</p>
          <h2>{preview ? "Their words. Their experiences." : "Experiences shared with us."}</h2>
          <p>Reflections on the people, work and everyday moments at Well Being Foundation.</p>
        </div>
        {preview ? (
          <SiteLink className="community-reviews-all" href="/testimonials/">
            All {communityTestimonials.length} testimonials <ArrowUpRight size={18} aria-hidden="true" />
          </SiteLink>
        ) : <span className="community-reviews-count">{reviews.length} community voices</span>}
      </div>
      <div className="community-reviews-grid">
        {reviews.map((review) => <ReviewCard key={review.id} review={review} preview={preview} />)}
      </div>
      {!preview && (
        <div className="community-reviews-footer">
          <p className="community-reviews-note">Each review reflects an individual experience. Reviews marked “Review excerpt” show part of a longer account.</p>
          <SiteLink className="community-reviews-all" href={googleReviewsUrl} target="_blank" rel="noopener noreferrer">
            View reviews on Google <ArrowUpRight size={18} aria-hidden="true" />
          </SiteLink>
        </div>
      )}
    </div>
  );
}
