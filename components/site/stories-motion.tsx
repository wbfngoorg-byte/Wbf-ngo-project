"use client";
import { SiteLink } from "./site-link";


import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "@/components/icons";
import { lockPageScroll } from "@/lib/scroll-lock";
import { editorialAlt, editorialImageProps } from "@/lib/editorial-images";
import stories from "@/lib/instagram-reels.json";


export function StoriesMotion() {
  const [playing, setPlaying] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);

  const move = (direction: number) => {
    const rail = track.current;
    if (!rail) return;
    const cards = rail.querySelectorAll<HTMLButtonElement>(".stories-reel");
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    rail.scrollBy({ left: direction * step, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  useEffect(() => {
    if (playing === null) return;
    const modal = dialog.current;
    modal?.showModal();
    const unlock = lockPageScroll();
    return () => { modal?.close(); unlock(); };
  }, [playing]);

  return (
    <section className="stories-motion" aria-labelledby="stories-motion-title">
      <div className="container">
        <header className="stories-motion-heading">
          <div>
            <h2 id="stories-motion-title">Stories in motion.</h2>
            <p>People, purpose and everyday moments from Well Being Foundation.</p>
          </div>
        </header>
        <div ref={track} id="stories-reel-track" className="stories-deck" role="region" aria-roledescription="carousel" aria-label="WBF Instagram stories"
          onKeyDown={(event) => {
            if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
            const cards = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>(".stories-reel"));
            const index = cards.indexOf(document.activeElement as HTMLButtonElement);
            if (index < 0) return;
            event.preventDefault();
            cards[Math.max(0, Math.min(cards.length - 1, index + (event.key === "ArrowRight" ? 1 : -1)))].focus({ preventScroll: true });
            move(event.key === "ArrowRight" ? 1 : -1);
          }}
        >
          {stories.map((story, index) => (
              <button key={story.id} type="button" className="stories-reel"
                aria-label={`Play ${story.title}`} onClick={() => setPlaying(index)}>
                <img src={story.image} {...editorialImageProps(story.image, "(max-width: 600px) 80vw, (max-width: 900px) 45vw, 25vw")} alt={editorialAlt(story.image) || story.title} width={360} height={640} loading="lazy" draggable={false} />
                <span className="stories-reel-shade" aria-hidden="true" />
                <span className="stories-reel-play" aria-hidden="true"><Play size={26} fill="currentColor" /></span>
              </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="stories-player" aria-labelledby="stories-player-title" onCancel={() => setPlaying(null)} onClose={() => setPlaying(null)} onClick={(event) => { if (event.target === event.currentTarget) setPlaying(null); }}>
        {playing !== null && <div className="stories-player-inner">
          <header><h3 id="stories-player-title">{stories[playing].title}</h3><button type="button" autoFocus aria-label="Close video" onClick={() => setPlaying(null)}><X size={22} /></button></header>
          <iframe src={`https://www.instagram.com/reel/${stories[playing].id}/embed/`} title={`Instagram reel: ${stories[playing].title}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
          <SiteLink href={`https://www.instagram.com/reel/${stories[playing].id}/`} target="_blank" rel="noreferrer">Watch on Instagram <ArrowUpRight size={17} aria-hidden="true" /></SiteLink>
        </div>}
      </dialog>
    </section>
  );
}
