"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Download, Search, X } from "@/components/icons";
import type { Entry } from "@/lib/content";
import { lockPageScroll } from "@/lib/scroll-lock";
import { MediaGuide, MediaPoster } from "./media-pages";
import { ProfilePhotoCollection } from "./profile-content";
import { SiteLink } from "./site-link";
import { SectionTitle } from "./shared";

const pageSize = 24;
type Photo = {
  id: string;
  title: string;
  image: string;
  alt: string;
  summary: string;
  width?: number;
  height?: number;
  archive: boolean;
};
export function PhotoGallery({ published }: { published: Entry[] }) {
  const [collection, setCollection] = useState("all");
  const [page, setPage] = useState(1);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const photos: Photo[] = published
    .filter((entry) => entry.status === "published" && entry.image)
    .map((entry) => ({
      id: entry.id,
      title: entry.title || "Gallery photo",
      image: entry.image,
      alt: String(
        entry.data.alt || entry.title || "Well Being Foundation gallery photo",
      ),
      summary: entry.summary,
      archive: entry.data.collection === "facebook-archive",
      width: Number(entry.data.width) || undefined,
      height: Number(entry.data.height) || undefined,
    }));
  const archiveCount = photos.filter((photo) => photo.archive).length;
  const filtered = photos.filter(
    (photo) =>
      collection === "all" ||
      (collection === "archive" ? photo.archive : !photo.archive),
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * pageSize;
  const visible = filtered.slice(start, start + pageSize);
  const active = activeIndex === null ? null : filtered[activeIndex];
  const isOpen = !!active;
  const collections = [
    { value: "all", label: "All images", count: photos.length },
    { value: "archive", label: "Facebook archive", count: archiveCount },
    ...(photos.length > archiveCount
      ? [
          {
            value: "published",
            label: "Published photos",
            count: photos.length - archiveCount,
          },
        ]
      : []),
  ];

  useEffect(() => {
    if (!isOpen) return;
    const modal = dialog.current;
    modal?.showModal();
    const unlock = lockPageScroll();
    return () => {
      if (modal?.open) modal.close();
      unlock();
    };
  }, [isOpen]);

  function changePage(next: number) {
    setPage(Math.max(1, Math.min(pageCount, next)));
    grid.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }
  function movePhoto(direction: number) {
    setActiveIndex((index) =>
      index === null
        ? null
        : Math.max(0, Math.min(filtered.length - 1, index + direction)),
    );
  }

  return (
    <>
      <MediaPoster topic="photos" />
      <section
        className="section container photo-archive"
        aria-label="Image Gallery collection"
      >
        <SectionTitle
          label="MOMENTS FROM OUR COMMUNITY"
          title="Image Gallery"
          description="Browse photographs and posters from the foundation’s collection. Select an image to take a closer look."
        />
        <div className="photo-archive-toolbar">
          <div
            className="photo-archive-filters"
            role="group"
            aria-label="Image collections"
          >
            {collections.map(({ value, label, count }) => (
              <button
                key={value}
                type="button"
                aria-pressed={collection === value}
                onClick={() => {
                  setCollection(value);
                  setPage(1);
                }}
              >
                {label} <span>{count.toLocaleString("en-IN")}</span>
              </button>
            ))}
          </div>
          <p role="status">
            Showing {filtered.length ? start + 1 : 0}–
            {Math.min(start + pageSize, filtered.length)} of{" "}
            {filtered.length.toLocaleString("en-IN")} images
          </p>
        </div>
        <div
          ref={grid}
          className="gallery-grid photo-archive-grid"
          id="photo-archive-grid"
        >
          {visible.map((photo, index) => (
            <button
              type="button"
              key={photo.id}
              aria-label={`Open ${photo.title}`}
              onClick={() => setActiveIndex(start + index)}
            >
              <div className="photo-archive-image">
                <img
                  src={photo.image}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="photo-archive-zoom" aria-hidden="true">
                <Search size={17} />
              </span>
            </button>
          ))}
        </div>
        {!filtered.length && <p>No images in this collection yet.</p>}
        <nav className="photo-archive-pagination" aria-label="Gallery pages">
          <button
            type="button"
            onClick={() => changePage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ArrowLeft size={18} aria-hidden="true" /> Previous
          </button>
          <label>
            Page{" "}
            <select
              aria-label="Gallery page"
              value={currentPage}
              onChange={(event) => changePage(Number(event.target.value))}
            >
              {Array.from({ length: pageCount }, (_, index) => (
                <option key={index + 1} value={index + 1}>
                  {index + 1}
                </option>
              ))}
            </select>{" "}
            of {pageCount}
          </label>
          <button
            type="button"
            onClick={() => changePage(currentPage + 1)}
            disabled={currentPage === pageCount}
          >
            Next <ArrowRight size={18} aria-hidden="true" />
          </button>
        </nav>
      </section>
      <ProfilePhotoCollection />
      <MediaGuide topic="photos" />
      <dialog
        ref={dialog}
        className="photo-archive-dialog"
        aria-labelledby="photo-preview-title"
        onClose={() => setActiveIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            movePhoto(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const box = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < box.left ||
            event.clientX > box.right ||
            event.clientY < box.top ||
            event.clientY > box.bottom
          )
            dialog.current?.close();
        }}
      >
        {active && (
          <>
            <header>
              <p>
                {activeIndex! + 1} / {filtered.length.toLocaleString("en-IN")}
              </p>
              <button
                type="button"
                autoFocus
                onClick={() => dialog.current?.close()}
                aria-label="Close image"
              >
                <X size={22} />
              </button>
            </header>
            <div className="photo-archive-stage">
              <img
                src={active.image}
                alt={active.alt}
                width={active.width}
                height={active.height}
              />
            </div>
            <div className="photo-archive-caption" aria-live="polite">
              <h3 id="photo-preview-title">{active.title}</h3>
              <p>{active.summary}</p>
            </div>
            <footer>
              <button
                type="button"
                aria-label="Previous image"
                disabled={activeIndex === 0}
                onClick={() => movePhoto(-1)}
              >
                <ArrowLeft size={20} />
              </button>
              <SiteLink
                href={active.image}
                target="_blank"
                rel="noopener noreferrer"
                download={active.archive ? true : undefined}
              >
                <Download size={17} aria-hidden="true" />{" "}
                {active.archive ? "Download image" : "Open original"}
              </SiteLink>
              <button
                type="button"
                aria-label="Next image"
                disabled={activeIndex === filtered.length - 1}
                onClick={() => movePhoto(1)}
              >
                <ArrowRight size={20} />
              </button>
            </footer>
          </>
        )}
      </dialog>
    </>
  );
}
