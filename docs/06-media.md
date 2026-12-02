# Media assets

All media lives in `public/media/` and is served from the site root (`/media/...`).

## Hero background video

| File | Purpose | Details |
|---|---|---|
| `hero-plant.mp4` | First-fold background on every route | 1600×900, H.264, no audio, 20.4 s seamless loop, 2.4 MB |
| `hero-plant-poster.jpg` | Poster frame shown before the video decodes; reused as the homepage final-CTA poster | 1600×900, 181 KB |

The video sits inside a `100svh` hero on every route. It is cropped with `object-fit: cover`, so the fold stays full-bleed on phone, tablet and desktop without letterboxing.

**Source:** Pexels — “Efficient Rock Crushing Machinery in Action” (video 40615769),
<https://www.pexels.com/video/40615769/>.

**Licence:** Pexels License — free to use, including commercially, no attribution
required. See <https://www.pexels.com/license/>.

**Edits applied:** scaled to 1600×900, frame rate reduced to 30 fps, audio removed,
colour-neutralised, H.264 CRF 31 with fast-start, and the clip is played forward then
reversed so the loop has no visible cut. The poster frame is taken from the same clip.

**Accessibility and performance:**

- The video is decorative: it is `aria-hidden`, muted, `playsInline`, and cannot be
  focused or picture-in-picture.
- It is paused and never autoplayed when `prefers-reduced-motion: reduce` is set; the
  poster remains visible instead.
- The poster is always the first paint, so hero copy is readable before the video loads.

## Replacing the clip

Keep the same filenames (or update `VIDEO_SRC` / `POSTER_SRC` in
`src/components/ui/HeroBackdrop.jsx`). Aim for a 16:9 clip of at least 1600 px wide,
no audio, under ~4 MB, and a loop that does not jump. Any replacement must be cleared
for commercial use and recorded in this file.
