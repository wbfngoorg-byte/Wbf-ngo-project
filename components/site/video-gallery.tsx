"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Play, X } from "@/components/icons";
import type { Entry } from "@/lib/content";
import videos from "@/lib/youtube-videos.json";
import { lockPageScroll } from "@/lib/scroll-lock";
import { mediaPages } from "@/lib/media-pages";
import { MediaGuide, MediaPoster } from "./media-pages";
import { SectionTitle } from "./shared";

type Video = { id: string; title: string; thumbnail: string; duration: string; url: string; summary: string; youtube: boolean };
const channelVideos: Video[] = videos.map((video) => ({ ...video, summary: "Published by Well Being Foundation on YouTube.", youtube: true }));

function youtubeId(value: string) {
  try {
    const url = new URL(value);
    if (url.hostname === "youtu.be") return url.pathname.slice(1).split("/")[0];
    if (["youtube.com", "www.youtube.com", "m.youtube.com"].includes(url.hostname))
      return url.searchParams.get("v") || url.pathname.match(/^\/(?:shorts|embed)\/([^/]+)/)?.[1];
  } catch { /* Entries without a viewing URL can still show their details. */ }
  return null;
}

export function VideoGallery({ published }: { published: Entry[] }) {
  const [active, setActive] = useState<Video | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const importedIds = new Set(videos.map((video) => video.id));
  const items: Video[] = [...channelVideos, ...published
    .filter((entry) => !importedIds.has(youtubeId(String(entry.data.url || "")) || ""))
    .map((entry) => ({
      id: `published-${entry.id}`, title: entry.title,
      thumbnail: entry.image || "/images/media/videos.webp", duration: "",
      url: /^https?:\/\//i.test(String(entry.data.url || "")) ? String(entry.data.url) : "",
      summary: entry.summary, youtube: !!youtubeId(String(entry.data.url || "")),
    }))];
  const isOpen = !!active;
  useEffect(() => {
    if (!isOpen) return;
    const modal = dialog.current;
    modal?.showModal();
    const unlock = lockPageScroll();
    return () => { if (modal?.open) modal.close(); unlock(); trigger.current?.focus({ preventScroll: true }); };
  }, [isOpen]);

  return <>
    <MediaPoster topic="videos" />
    <section className="section container video-collection" aria-label="Video Gallery collection">
      <SectionTitle label="EXPLORE THE COLLECTION" title="Video Gallery" description={mediaPages.find((page) => page.id === "videos")!.introduction} />
      <div className="video-collection-grid">
        {items.map((video) => <button className="video-collection-card" key={video.id} type="button" aria-label={`Preview ${video.title}`} onClick={(event) => { trigger.current = event.currentTarget; setActive(video); }}>
          <span className="video-collection-thumbnail">
            <img src={video.thumbnail} alt="" width={720} height={404} loading="lazy" decoding="async" />
            <span className="video-collection-play" aria-hidden="true"><Play size={17} /></span>
            {video.duration && <span className="video-collection-duration">{video.duration}</span>}
          </span>
          <span className="video-collection-info"><span className="video-collection-title" title={video.title}>{video.title}</span><span className="video-collection-source"><span>Preview video</span><span className="video-collection-arrow" aria-hidden="true"><ArrowRight size={15} /></span></span></span>
        </button>)}
      </div>
    </section>
    <MediaGuide topic="videos" />
    {active && <dialog ref={dialog} className="video-preview" aria-labelledby="video-preview-title" onCancel={() => setActive(null)} onClick={(event) => { if (event.target === event.currentTarget) setActive(null); }}>
      <div className="video-preview-inner">
        <button type="button" className="video-preview-close" aria-label="Close video preview" autoFocus onClick={() => setActive(null)}><X size={22} /></button>
        <div className="video-preview-image"><img src={active.thumbnail} alt={`Thumbnail for ${active.title}`} width={720} height={404} />{active.duration && <span className="video-collection-duration">{active.duration}</span>}</div>
        <div className="video-preview-copy"><p className="eyebrow">WELL BEING FOUNDATION</p><h2 id="video-preview-title">{active.title}</h2>{active.summary && <p>{active.summary}</p>}{active.url && <a className="button" href={active.url} target="_blank" rel="noopener noreferrer">{active.youtube ? "Watch on YouTube" : "Watch at source"}<ArrowUpRight size={18} aria-hidden="true" /></a>}</div>
      </div>
    </dialog>}
  </>;
}
