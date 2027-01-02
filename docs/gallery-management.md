# Admin-managed galleries

Use `/admin/gallery/` to upload photos or add HTTPS video/film links. Title inputs are removed. Existing names are preserved when editing, while new entries receive a default name for accessible labels. Description and image alt text remain optional. YouTube links get a thumbnail automatically unless a cover image is supplied.

The gallery list supports search, collection filters and 24 items per page. Publish makes an item public; Hide keeps it as a draft; Remove archives the CMS record. Original bundled images are retained. Public galleries read published CMS records only, with no static entries appended after removal. The content mutation route expires the public content cache immediately after successful changes.

## One-time import

The import preserves all 1,288 Facebook photos, 20 YouTube videos, original thumbnails, descriptions, dimensions, order and durations. It leaves existing CMS entries alone. Stable kind/slug keys and soft deletion prevent repeated imports from restoring removed entries or overwriting edits.

Deploy this gallery implementation before applying the import: the old photo component appends the archive itself and would otherwise show duplicates. From the repository root, with the intended database configured in the environment:

```sh
node scripts/import-gallery.mjs         # counts only; no writes
node scripts/import-gallery.mjs --apply # transactional import with an audit record
node scripts/import-gallery.mjs         # should report pending: 0
```

Do not add this command to the build or seed step. Imported media files already ship in `public/`; admin uploads use the existing signed storage upload flow. The manifests remain import provenance, not runtime gallery content.

## User-requested gallery clearing (2 January 2027)

All Image Gallery records were removed using the existing archive/delete behavior: 1,285 active photos were archived, alongside five already archived records. There are no active photo entries. Keep these records archived; their stable keys prevent seed/import reruns from restoring deleted photos. The static “Activities in pictures” block was also removed from the Image Gallery. New photos can still be added through admin when requested.
