# Images for the new portfolio

Drop each finished image into `public/assets/` with the exact filename shown.
Nothing else needs changing. Until a file exists, the site shows the old image.

---

## 1. Hero portrait (most important) → `public/assets/portrait.png`

**Spec:** transparent PNG cut-out, portrait 3:4, at least 1200 × 1600 px. Waist-up, body slightly turned, head in the top third, hands and table out of frame.
The site shows it in colour in light mode and turns it black-and-white automatically in dark mode, so one image covers both.

**Best option: your own photo.** Take a waist-up photo against a plain wall in daylight, then remove the background (remove.bg, Photoshop, Canva).

**AI prompt (attach your own photo as the reference image):**

> Waist-up editorial portrait of the man in the reference photo, same face, same hairstyle, same skin tone, natural expression with a slight confident smile, looking at the camera. Wearing a well-fitted charcoal suit jacket over a plain white shirt, no tie (or: a plain black crew-neck t-shirt). Body turned about 15 degrees to the left, shoulders relaxed. Soft large-window light from the left, gentle shadow on the right cheek, high-end fashion-magazine look, sharp focus on the eyes, 85mm lens, f/2.8. Plain light-grey seamless studio background, so the background can be removed cleanly. Photorealistic, no text, no logos, no accessories in the hands. 3:4 vertical.

Afterwards, remove the background and export it as a PNG with transparency.

---

## 2. Project screenshots (overwrite the old files)

**Spec:** 16:10 landscape, 1600 × 1000 px or larger, PNG or JPG (keep the `.png` filename).
They're shown inside a desktop-monitor frame, cropped from the top, so the top 60% of each image matters most.
**Real screenshots of your live projects are always better than AI images.** Use these prompts only for projects you can't screenshot.

### `public/assets/saas_dashboard.png` — SaaS Analytics Dashboard
> Flat UI screenshot of a modern SaaS analytics dashboard web app, dark theme (#0f1115 background), left sidebar navigation, top row of four KPI cards (Active users, MRR, Churn, Conversion), a large smooth area chart of weekly active users, a bar chart of revenue by plan, and a recent-transactions table. Clean sans-serif typography, one accent colour (electric blue), generous spacing, crisp pixel-perfect UI, straight-on screenshot, no device frame, no perspective, no people. 16:10.

### `public/assets/ai_generator.png` — AI Content Generator
> Flat UI screenshot of an AI writing-assistant web app, light theme with warm off-white background, left panel with template list (Blog post, Ad copy, Product description, Summarise report), centre editor showing a generated blog draft with a heading and paragraphs, right panel with tone and length controls and a "Generate" button. Clean modern sans-serif, one accent colour (violet), soft shadows, straight-on screenshot, no device frame, no perspective, no people. 16:10.

### `public/assets/ecommerce_platform.png` — E-Commerce Platform
> Flat UI screenshot of a premium e-commerce storefront homepage for tech accessories, white background, top navigation with logo, search bar and cart icon, a hero banner with a headline and product image of headphones, below it a grid of six product cards with prices and "Add to cart" buttons. Minimal, high-end, clean sans-serif typography, one accent colour (deep blue), straight-on screenshot, no device frame, no perspective, no people. 16:10.

---

## 3. Optional: link preview image → `public/og.png`

**Spec:** 1200 × 630 px. This is what shows up when your link is shared on WhatsApp, LinkedIn or X.

> Minimal social-share banner, warm paper background (#eeebe5), on the left in large black sans-serif text "Anurag Goyal" and below it in grey "Full-stack developer", on the right four tall painted wooden doors side by side in blue, muted purple, sage green and burnt orange, each with a small brass nameplate, soft warm light spilling from behind a slightly open door. Clean, editorial, lots of negative space. 1200×630.

(Tell me when it's added and I'll wire up the `og:image` tags.)

---

## Content to confirm (in `src/data.ts`)

These placeholders were carried over from the old site and still need your real values:

| Field | Current value |
|---|---|
| Email | `hello@arjundev.com` |
| GitHub / LinkedIn / Twitter | generic `github.com`, `linkedin.com`, `twitter.com` |
| Project live + source links | `demo.com` / `github.com` |
| Resume link | `#` |
| Time zone in the nav clock | `Asia/Kolkata` (India). Change it if that's wrong |
| Story chapter places | e.g. "Frontend developer intern". Add company / college names if you like |
