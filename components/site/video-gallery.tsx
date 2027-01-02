"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Play, X } from "@/components/icons";
import type { Entry } from "@/lib/content";
import { youtubeId, videoThumbnail } from "@/lib/gallery";
import { lockPageScroll } from "@/lib/scroll-lock";
import { mediaPages } from "@/lib/media-pages";
import { MediaGuide, MediaPoster } from "./media-pages";
import { SectionTitle } from "./shared";

type Video = {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  url: string;
  summary: string;
  youtube: boolean;
};
export function VideoGallery({ published }: { published: Entry[] }) {
  const [active, setActive] = useState<Video | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const items: Video[] = published
    .filter((entry) => entry.status === "published")
    .map((entry) => ({
      id: entry.id,
      title: entry.title || "Community video",
      thumbnail:
        entry.image ||
        videoThumbnail(String(entry.data.url || "")) ||
        "/images/media/videos.webp",
      duration: String(entry.data.duration || ""),
      url: /^https?:\/\//i.test(String(entry.data.url || ""))
        ? String(entry.data.url)
        : "",
      summary: entry.summary,
      youtube: !!youtubeId(String(entry.data.url || "")),
    }));
  const isOpen = !!active;
  useEffect(() => {
    if (!isOpen) return;
    const modal = dialog.current;
    modal?.showModal();
    const unlock = lockPageScroll();
    return () => {
      if (modal?.open) modal.close();
      unlock();
      trigger.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  return (
    <>
      <MediaPoster topic="videos" />
      <section
        className="section container video-collection"
        aria-label="Video Gallery collection"
      >
        <SectionTitle
          label="EXPLORE THE COLLECTION"
          title="Video Gallery"
          description={
            mediaPages.find((page) => page.id === "videos")!.introduction
          }
        />
        {!items.length && <p>No videos published yet.</p>}
        <div className="video-collection-grid">
          {items.map((video) => (
            <button
              className="video-collection-card"
              key={video.id}
              type="button"
              aria-label={`Preview ${video.title}`}
              onClick={(event) => {
                trigger.current = event.currentTarget;
                setActive(video);
              }}
            >
              <span className="video-collection-thumbnail">
                <img
                  src={video.thumbnail}
                  alt=""
                  width={720}
                  height={404}
                  loading="lazy"
                  decoding="async"
                />
                <span className="video-collection-play" aria-hidden="true">
                  <Play size={17} />
                </span>
                {video.duration && (
                  <span className="video-collection-duration">
                    {video.duration}
                  </span>
                )}
              </span>
              <span className="video-collection-info">
                <span className="video-collection-title" title={video.title}>
                  {video.title}
                </span>
                <span className="video-collection-source">
                  <span>Preview video</span>
                  <span className="video-collection-arrow" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>
      <MediaGuide topic="videos" />
      {active && (
        <dialog
          ref={dialog}
          className="video-preview"
          aria-labelledby="video-preview-title"
          onCancel={() => setActive(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActive(null);
          }}
        >
          <div className="video-preview-inner">
            <button
              type="button"
              className="video-preview-close"
              aria-label="Close video preview"
              autoFocus
              onClick={() => setActive(null)}
            >
              <X size={22} />
            </button>
            <div className="video-preview-image">
              <img
                src={active.thumbnail}
                alt={`Thumbnail for ${active.title}`}
                width={720}
                height={404}
              />
              {active.duration && (
                <span className="video-collection-duration">
                  {active.duration}
                </span>
              )}
            </div>
            <div className="video-preview-copy">
              <p className="eyebrow">WELL BEING FOUNDATION</p>
              <h2 id="video-preview-title">{active.title}</h2>
              {active.summary && <p>{active.summary}</p>}
              {active.url && (
                <a
                  className="button"
                  href={active.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {active.youtube ? "Watch on YouTube" : "Watch at source"}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
