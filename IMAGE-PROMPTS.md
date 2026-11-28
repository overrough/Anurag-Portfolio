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

## 2. Project screenshots (optional)

Project cards currently show a drawn code-window, because the old live demos no longer exist on Vercel.
To show a real screenshot instead, save it to `public/assets/projects/<id>.png` (16:10, about 1600 × 1000 px),
then add `image: '/assets/projects/<id>.png'` to that project in `src/data.ts`.
If a project goes live again, add `liveUrl: 'https://…'` next to it as well.

Project ids: `course`, `blog`, `shop`, `books`, `rag`, `weather`, `amazon`, `banking`, `library`.
Use real screenshots of the running apps. Don't use AI-generated mock-ups for real projects.

---

## 3. Optional: link preview image → `public/og.png`

**Spec:** 1200 × 630 px. This is what shows up when your link is shared on WhatsApp, LinkedIn or X.

> Minimal social-share banner, warm paper background (#eeebe5), on the left in large black sans-serif text "Anurag Goyal" and below it in grey "Full-stack developer", on the right four tall painted wooden doors side by side in blue, muted purple, sage green and burnt orange, each with a small brass nameplate, soft warm light spilling from behind a slightly open door. Clean, editorial, lots of negative space. 1200×630.

(Tell me when it's added and I'll wire up the `og:image` tags.)

---

## Content to confirm (in `src/data.ts`)

The content now comes from Anurag's GitHub profile, his repos and his earlier portfolio. Please check:

| Field | Current value |
|---|---|
| Story dates | Taken from when each GitHub repo was created (Nov 2024 → Aug 2026) |
| Education | BCA completed June 2026 (Dr MPS Institute, Agra); MCA in progress. Add the MCA college name if wanted |
| RAG Pipeline description | Written from his stated stack (LangChain, Ollama, vector DBs); the repo has no README |
| Resume | Links to the PDF hosted on his old portfolio |
| Phone number | Deliberately left off the site |
