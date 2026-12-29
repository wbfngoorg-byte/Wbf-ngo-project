"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";
import { communityDreams } from "@/lib/impact-photos";
import { SiteLink } from "./site-link";

export function HomeImpactGallery() {
  const [viewportRef, carousel] = useEmblaCarousel({ loop: true, align: "start" });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!carousel) return;
    const update = () => setSelected(carousel.selectedScrollSnap());
    carousel.on("select", update);
    carousel.on("reInit", update);
    return () => {
      carousel.off("select", update);
      carousel.off("reInit", update);
    };
  }, [carousel]);

  return (
    <section className="happy-interns home-impact-gallery" aria-labelledby="home-impact-title">
      <div className="container">
        <div className="happy-interns-heading">
          <div>
            <p className="eyebrow">COMMUNITY VOICES</p>
            <h2 id="home-impact-title">My Dream for India</h2>
            <p>Children share their hopes for education, health, equality and opportunity.</p>
          </div>
          <SiteLink className="happy-interns-link" href="/impact-reports/">
            Impact reports <ArrowUpRight size={18} aria-hidden="true" />
          </SiteLink>
        </div>

        <div role="region" aria-roledescription="carousel" aria-label="My Dream for India photographs">
          <div
            className="happy-interns-viewport"
            ref={viewportRef}
            tabIndex={0}
            aria-label="Drag or swipe to browse photos. You can also use the left and right arrow keys."
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                if (event.key === "ArrowLeft") carousel?.scrollPrev();
                else carousel?.scrollNext();
              }
            }}
          >
            <div className="happy-interns-track">
              {communityDreams.map((dream, index) => (
                <figure className="happy-interns-slide home-impact-slide" key={dream} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${communityDreams.length}`}>
                  <Image
                    src={`/images/impact/my-dream-for-india/${String(index + 1).padStart(2, "0")}.png`}
                    alt={`My Dream for India: ${dream} — a message held by a young participant.`}
                    width={1080}
                    height={1920}
                    sizes="(max-width: 600px) 82vw, (max-width: 900px) 50vw, 25vw"
                    loading="lazy"
                    draggable={false}
                  />
                  <figcaption>{dream}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="happy-interns-footer">
            <div className="happy-interns-controls">
              <span className="happy-interns-count" aria-live="polite">{String(selected + 1).padStart(2, "0")} <span>/ {communityDreams.length}</span></span>
              <button type="button" onClick={() => carousel?.scrollPrev()} aria-label="Previous community photo"><ArrowLeft size={20} aria-hidden="true" /></button>
              <button type="button" onClick={() => carousel?.scrollNext()} aria-label="Next community photo"><ArrowRight size={20} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
