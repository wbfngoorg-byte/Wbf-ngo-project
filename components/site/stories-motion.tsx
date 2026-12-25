"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from "@/components/icons";
import { lockPageScroll } from "@/lib/scroll-lock";
import { editorialAlt, editorialImageProps } from "@/lib/editorial-images";
import { SocialLogo } from "./brand-logos";
import stories from "@/lib/instagram-reels.json";


export function StoriesMotion() {
  const [position, setPosition] = useState({ first: 1, last: 4, atStart: true, atEnd: false });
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
    const rail = track.current;
    if (!rail) return;
    const update = () => {
      const cards = Array.from(rail.querySelectorAll<HTMLButtonElement>(".stories-reel"));
      const bounds = rail.getBoundingClientRect();
      const visible = cards.flatMap((card, index) => {
        const rect = card.getBoundingClientRect();
        return rect.right > bounds.left + 8 && rect.left < bounds.right - 8 ? [index + 1] : [];
      });
      setPosition({ first: visible[0] ?? 1, last: visible.at(-1) ?? 1,
        atStart: rail.scrollLeft < 2, atEnd: rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2 });
    };
    update();
    rail.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    return () => { rail.removeEventListener("scroll", update); observer.disconnect(); };
  }, []);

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
            <p className="eyebrow">FROM OUR COMMUNITY</p>
            <h2 id="stories-motion-title">Stories in motion.</h2>
            <p>People, purpose and everyday moments from Well Being Foundation.</p>
          </div>
          <a className="stories-instagram-link" href="https://www.instagram.com/wbfngo/reels/" target="_blank" rel="noreferrer">
            <SocialLogo name="instagram" size={20} aria-hidden="true" /> @wbfngo <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </header>
        <div className="stories-slider-controls">
          <span className="stories-status" aria-live="polite" aria-atomic="true">{position.first}–{position.last} / {stories.length} reels</span>
          <div className="stories-slider-arrows">
            <button type="button" aria-label="Previous reels" aria-controls="stories-reel-track" disabled={position.atStart} onClick={() => move(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
            <button type="button" aria-label="Next reels" aria-controls="stories-reel-track" disabled={position.atEnd} onClick={() => move(1)}><ArrowRight size={20} aria-hidden="true" /></button>
          </div>
        </div>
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
                <span className="stories-reel-badge"><SocialLogo name="instagram" size={16} aria-hidden="true" /> WBF REELS</span>
                <span className="stories-reel-play" aria-hidden="true"><Play size={26} fill="currentColor" /></span>
                <span className="stories-reel-caption"><small>{story.label}</small><strong>{story.title}</strong></span>
              </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="stories-player" aria-labelledby="stories-player-title" onCancel={() => setPlaying(null)} onClose={() => setPlaying(null)} onClick={(event) => { if (event.target === event.currentTarget) setPlaying(null); }}>
        {playing !== null && <div className="stories-player-inner">
          <header><h3 id="stories-player-title">{stories[playing].title}</h3><button type="button" autoFocus aria-label="Close video" onClick={() => setPlaying(null)}><X size={22} /></button></header>
          <iframe src={`https://www.instagram.com/reel/${stories[playing].id}/embed/`} title={`Instagram reel: ${stories[playing].title}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
          <a href={`https://www.instagram.com/reel/${stories[playing].id}/`} target="_blank" rel="noreferrer">Watch on Instagram <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>}
      </dialog>
    </section>
  );
}
