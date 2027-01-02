# YouTube video gallery

The 20 video entries in `lib/youtube-videos.json` were read from the public Videos tab of https://www.youtube.com/@wbfngo/videos on 2 January 2027. Channel ID: `UC-Gt-mqCYOGLYacBijGPsaA`.

Titles, video IDs, order and durations are preserved from the channel metadata. Identical titles with different video IDs are separate uploads. No descriptions, dates or view counts were invented.

The original thumbnail JPEGs (720 × 404 or 480 × 270) are stored under `public/images/youtube/` so cards load without contacting YouTube. Video previews link to the original YouTube watch page in a new tab; video and audio files are not downloaded or hosted. Existing CMS video entries are retained and duplicate YouTube IDs are omitted. Films remain in their separate collection.

This is a static collection. Update the manifest and thumbnails to add later channel uploads.
