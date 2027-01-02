"use client";
import { useId, useRef, type ReactNode } from "react";

export function FocusCarousel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const drag = useRef<{ x: number; scroll: number; pointer: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  function step(direction: number) {
    const track = ref.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-program-card]");
    const gap = parseFloat(getComputedStyle(track.firstElementChild!).columnGap) || 20;
    track.scrollBy({ left: direction * ((card?.offsetWidth || track.clientWidth * .8) + gap), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  function finish() {
    const track = ref.current;
    if (track && drag.current && track.hasPointerCapture(drag.current.pointer)) track.releasePointerCapture(drag.current.pointer);
    drag.current = null;
    track?.removeAttribute("data-dragging");
  }
  return (
    <div className="focus-carousel">
      <div id={id} ref={ref} className="focus-carousel-track" role="region" aria-label="Explore all focus areas" tabIndex={0}
        onDragStart={(event) => event.preventDefault()}
        onPointerDown={(event) => {
          suppressClick.current = false;
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          drag.current = { x: event.clientX, scroll: event.currentTarget.scrollLeft, pointer: event.pointerId, moved: false };
        }}
        onPointerMove={(event) => {
          const current = drag.current;
          if (!current) return;
          const distance = event.clientX - current.x;
          if (!current.moved && Math.abs(distance) < 7) return;
          current.moved = true;
          suppressClick.current = true;
          event.currentTarget.dataset.dragging = "true";
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.setPointerCapture(event.pointerId);
          event.currentTarget.scrollLeft = current.scroll - distance;
        }}
        onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}
        onPointerLeave={() => { if (!drag.current?.moved) finish(); }}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail !== 0) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; }
        }}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
          event.preventDefault(); step(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >{children}</div>
    </div>
  );
}
