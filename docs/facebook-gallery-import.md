# Facebook photo archive

Imported the user-supplied `ngofacebookphotos.rar 2` archive into the Image Gallery.

- 1,288 files extracted and decoded successfully: 1,282 JPG, 4 JFIF and 2 PNG.
- All entries retained, including five byte-identical repeats, as the request was to include every image.
- Public assets: `public/images/facebook-gallery/`. JPEG/JFIF files use `.jpg`; PNG files retain `.png`.
- Manifest: `lib/facebook-gallery.json`, containing public filenames, original filenames and dimensions.
- Every published file matches the extracted original byte for byte. No recompression, cropping, upscaling or fabricated captions were applied.
- Total original file content: 14,584,062 bytes. Most originals are small Facebook thumbnails: median longest edge 206 px; range 200–960 px.

The `/photos/` and `/gallery/` routes show 24 images per page. Native dialog previews support previous/next controls, arrow keys, Escape, focus restoration and downloads. Existing CMS photos remain available through the Published photos filter. Archive files stay bundled with the website, but all gallery visibility, descriptions and ordering are managed through CMS records at `/admin/gallery/`. Removing an entry archives its record and removes it from the public gallery; it does not delete the original file. The public component has no static fallback that can restore removed items.

The extracted originals and import inventory are retained locally under the ignored `outputs/facebook-gallery-import/` directory. The archive itself is not published.
