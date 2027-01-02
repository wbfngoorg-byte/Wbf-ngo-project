import { readFileSync } from "node:fs";

// Stable slugs make reruns harmless, including for entries removed (archived) by admins.
export function galleryImportRows() {
  const photos = JSON.parse(
    readFileSync(
      new URL("../lib/facebook-gallery.json", import.meta.url),
      "utf8",
    ),
  );
  const videos = JSON.parse(
    readFileSync(
      new URL("../lib/youtube-videos.json", import.meta.url),
      "utf8",
    ),
  );
  return [
    ...photos.map((photo, index) => ({
      kind: "gallery",
      slug: `facebook-${photo.file.replace(/\.[^.]+$/, "")}`,
      title: `Archive image ${String(index + 1).padStart(4, "0")}`,
      summary: "From Well Being Foundation’s Facebook photo archive.",
      image: `/images/facebook-gallery/${photo.file}`,
      category: "Photos",
      sort: 1000 + index,
      data: {
        collection: "facebook-archive",
        alt: `Well Being Foundation Facebook archive image ${index + 1}`,
        width: photo.width,
        height: photo.height,
      },
    })),
    ...videos.map((video, index) => ({
      kind: "video",
      slug: `youtube-${video.id
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")}`,
      title: video.title,
      summary: "Published by Well Being Foundation on YouTube.",
      image: video.thumbnail,
      category: "Videos",
      sort: 1000 + index,
      data: {
        collection: "youtube-channel",
        url: video.url,
        duration: video.duration,
        youtubeId: video.id,
      },
    })),
  ];
}
