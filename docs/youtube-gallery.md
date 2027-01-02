# YouTube video gallery

The 20 video entries in `lib/youtube-videos.json` were read from the public Videos tab of https://www.youtube.com/@wbfngo/videos on 2 January 2027. Channel ID: `UC-Gt-mqCYOGLYacBijGPsaA`.

Titles, video IDs, order and durations are preserved from the channel metadata. Identical titles with different video IDs are separate uploads. No descriptions, dates or view counts were invented.

The original thumbnail JPEGs (720 × 404 or 480 × 270) are stored under `public/images/youtube/` so cards load without contacting YouTube. Video previews link to the original YouTube watch page in a new tab; video and audio files are not downloaded or hosted. Existing CMS video entries are retained. Imported uploads are individual CMS records. Films remain in their separate collection.

Manage videos at `/admin/gallery/`: add a link, optionally upload a cover, publish, hide, edit or remove. No title field is required. Existing imported titles and durations are preserved; new items receive a default accessible name and YouTube links receive an automatic thumbnail. Films remain separate. The manifest is import provenance, not a public fallback.
