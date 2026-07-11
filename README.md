# संकेत ❤ श्रद्धा — Digital Wedding Invitation

A premium, single-page digital wedding invitation built in the **Luxury Maharashtrian** style —
deep royal maroon, wine red, and champagne gold, with temple-inspired borders, floating flower
petals, golden sparkles, and smooth scroll animations. Pure HTML5 / CSS3 / vanilla JavaScript —
no build step, no backend, no framework required.

---

## 1. Quick start (Live Server)

1. Open this folder (`Sanket-Shradha-Wedding`) in VS Code.
2. Install the **Live Server** extension if you don't already have it.
3. Right-click `index.html` → **Open with Live Server**.
4. The site opens at `http://127.0.0.1:5500/` (or similar) and works immediately.

You can also just double-click `index.html` to open it directly in a browser — everything
except the loading of Google Fonts / CDN libraries needs an internet connection, which is fine
for normal browsing.

---

## 2. Folder structure

```
Sanket-Shradha-Wedding/
├── index.html          → all site markup, in one page, organized by <section id="...">
├── style.css            → every style, organized into numbered, commented blocks
├── script.js             → every behaviour, organized into numbered, commented blocks
├── README.md             → this file
├── DEPLOYMENT.md          → GitHub Pages / hosting guide
├── assets/
│   └── music/
│       └── dhaga.mp3      → background song (placeholder — replace with the real track)
├── images/                → photo1.jpg … photo7.jpg (placeholders — replace with real photos)
├── icons/                 → Ganesha artwork, temple-arch divider, petal, mandala corner, favicon
├── music/                 → reserved folder if you prefer to organize music outside /assets
└── fonts/                 → reserved folder for self-hosted font files (optional, see below)
```

---

## 3. How to replace the photos

The gallery and hero images all point to `images/photo1.jpg` through `images/photo7.jpg`.

1. Rename your own photos to match exactly: `photo1.jpg`, `photo2.jpg`, … `photo7.jpg`.
2. Drop them into the `images/` folder, overwriting the placeholder files.
3. Keep photos **portrait or square**, ideally under 500 KB each (use [squoosh.app](https://squoosh.app)
   or Photoshop "Save for Web" to compress) so the site stays fast on mobile data.
4. If you want more or fewer than 7 photos:
   - Open `index.html`.
   - Find the `<!-- SECTION 8: PHOTO GALLERY -->` block.
   - Duplicate or remove a `<div class="swiper-slide">...</div>` block (Swiper carousel) and a
     `<div class="gallery-grid-item">...</div>` block (grid), updating the `src`, `alt`, and
     `data-full` attributes.

The hero circular photo uses `images/photo1.jpg`, and the bride/groom cards use `photo2.jpg`
(groom) and `photo3.jpg` (bride) — change those `src` paths in `index.html` if you'd like
different photos there specifically.

---

## 4. How to replace the music

1. Add your song file to `assets/music/`, named `dhaga.mp3` (or update the path below).
2. If you use a different filename, open `index.html` and find:
   ```html
   <audio id="bgMusic" src="assets/music/dhaga.mp3" loop preload="auto"></audio>
   ```
   Change `src="assets/music/dhaga.mp3"` to your file's path.
3. Keep the MP3 under ~5 MB for fast loading — trim intros/outros if needed.
4. Browsers block **autoplay with sound** until the visitor interacts with the page — that's why
   the "निमंत्रण उघडा" (Open Invitation) button doubles as the trigger that starts the music.
   Guests can also start/stop the song anytime with the floating gold music button
   (bottom-right corner).

> **Note:** the `dhaga.mp3` shipped in this project is a silent placeholder so the site runs
> immediately. Replace it with the real "धागा धागा" audio file before sending the invitation.

---

## 5. How to change the wedding details

Almost everything is plain Marathi text directly inside `index.html`. Use your editor's
Find & Replace across the file for the fastest updates:

| What to change              | Where to look in `index.html`                              |
|------------------------------|--------------------------------------------------------------|
| Bride & groom names           | `.loader-names`, `.hero-names` (search for `संकेत` / `श्रद्धा`) |
| Wedding date shown as text    | `.loader-date`, `.hero-date` (search for `२४ जुलै २०२६`)         |
| Actual countdown target date  | `script.js` → top of the file, `const WEDDING_DATE = new Date('2026-07-24T14:55:00');` |
| Invitation paragraph           | `<section id="invitation">` → `.invitation-text` / `.invitation-subtext` |
| Bride / groom full names       | `<section id="couple">` → `.couple-name` |
| Parents' names                 | `<section id="parents">` → `.parent-name` |
| Event schedule (साखरपुडा / हळद / शुभविवाह) | `<section id="events">` → each `.timeline-content` block |
| Venue name & address           | `<section id="venue">` |
| Google Maps link               | `<section id="venue">` → the `<a href="https://maps.app.goo.gl/...">` |
| Phone number / WhatsApp        | `<section id="contact">` → update both the visible number and the `tel:` / `wa.me/` links |
| Footer message                 | `<footer class="footer-section">` |

**Tip:** the countdown timer target (`WEDDING_DATE` in `script.js`) is the only date that must
be in `YYYY-MM-DDTHH:MM:SS` format — everything else is just visible Marathi text you can edit
freely.

---

## 6. Colors & fonts (design tokens)

All colors and the font stack live at the very top of `style.css`, inside `:root { ... }`:

```css
--maroon-deep:   #4A0E1F;   /* primary background */
--wine:          #6E1730;   /* secondary background */
--gold:          #D4AF37;   /* primary accent */
--gold-bright:   #F1D77E;   /* headings, glowing accents */
--champagne:     #F0DFAE;   /* secondary text */
--ivory:         #FFF8F0;   /* body text on dark backgrounds */
```

Change any hex value once here and it updates across the entire site.

Typography uses **Tiro Devanagari Marathi** (loaded from Google Fonts) with **Noto Serif
Devanagari** as a fallback. If you prefer to self-host fonts (for privacy or offline use):

1. Download the `.woff2` files for both fonts.
2. Place them in the `fonts/` folder.
3. Add `@font-face` rules at the top of `style.css` and remove the Google Fonts `<link>` tags
   from `index.html`.

---

## 7. Sections included

1. **Loading screen** — Ganesha artwork, shloka, names, date, golden "निमंत्रण उघडा" button
2. **Hero** — large circular couple photo, animated golden border, floating petals & sparkles
3. **Traditional invitation** — formal Marathi invitation paragraph
4. **Bride & groom** — luxury cards with photos and full names
5. **Parents** — वर पक्ष / वधू पक्ष cards
6. **Countdown timer** — live days / hours / minutes / seconds to the wedding
7. **Events timeline** — साखरपुडा, हळद, शुभविवाह with dates and times
8. **Photo gallery** — Swiper carousel + responsive grid, with fullscreen lightbox zoom
9. **Venue** — address and a button linking directly to Google Maps
10. **Contact** — phone number with Call and WhatsApp buttons
11. **Background music** — floating control, autoplays after the first tap
12. **Footer** — thank-you message

---

## 8. Performance notes

- All gallery images use `loading="lazy"` so off-screen photos don't slow the initial load.
- Fonts, Bootstrap, GSAP, AOS, Swiper, and Font Awesome load from CDNs with `preconnect` hints.
- Animations respect `prefers-reduced-motion` for guests who have that OS setting enabled.
- Keep photo file sizes small (see Section 3) — this is the single biggest lever for a fast
  experience on mobile data.

---

## 9. Browser support

Tested against current versions of Chrome, Safari (iOS & macOS), Firefox, and Edge. The layout
is mobile-first and scales up smoothly through tablet and desktop breakpoints.

---

Need to deploy this so guests can open it from a link? See **DEPLOYMENT.md**.
