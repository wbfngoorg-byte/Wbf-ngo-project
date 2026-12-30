"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowUpRight } from "@/components/icons";
import { communityDreams } from "@/lib/impact-photos";
import { SiteLink } from "./site-link";

export function HomeImpactGallery() {
  const [viewportRef, carousel] = useEmblaCarousel({ loop: true, align: "start" });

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
        </div>
      </div>
    </section>
  );
}
