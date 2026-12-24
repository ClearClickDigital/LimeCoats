# Limecoats: website changes (23-12-26)

## Rules for the agent
- Do ONE section at a time, in order. After each: run the type check, list the files changed, then STOP and wait for approval.
- Read the current component and `@/lib/site-content` before editing. Don't change other sections.
- Reuse existing tokens (background, sand, primary, olive, cream), `font-display`, `SectionLabel`, `Reveal` and `CornerButton` (the theme button).
- Check 375px, 768px and 1440px+ widths: no horizontal scroll. Content aligns with `max-w-[100rem] mx-auto px-6 md:px-12`.
- Keyboard access and visible focus on everything clickable. Respect reduced motion.
- Never invent client quotes, names, project facts or contact details. Use clearly marked placeholders.

## 1. Benefits ("Why lime plaster")
References: `reference/benefits-hard-edge.png`, `reference/benefits-thin-line.png`
- Cards: more transparent (about `bg-card/45` with a light backdrop blur) and a soft, subtle shadow (e.g. `0 8px 24px rgb(0 0 0 / 0.08)`).
- Card titles: bold (load the bold italic weight if it is missing) with a slight-to-medium text shadow (e.g. `0 1px 4px rgb(0 0 0 / 0.18)`).
- Remove the hard edges: overlay a gradient about 8rem tall at the top (from `background`, matching About, to transparent) and at the bottom (to `sand`, matching Finishes). Overlays sit behind the content with `pointer-events-none`.
- Remove the thin horizontal line above the cards (`border-t` on the `<ul>`). Keep the spacing.
- Done when: no visible seam or line, and all text stays readable.

## 2. Our Projects
- Grid: 3 columns x 2 rows (6 cards), centred, square 1:1, rounded corners. Tablet 2 columns, mobile 1.
- Hover/focus: image zooms slightly, a dark tint fades in, and the project info appears centred on it. On touch screens, show the info along the bottom at all times.
- Click: popup matching the Our Finishes viewer (large image, thumbnails, title, info, close, arrows, Esc, "Book a visit"). Share that component instead of copying it, and keep Finishes working as before.
- Below the grid: a "View more projects" theme button that reveals the remaining projects in place. Hide it when there are none left.
- Remove the section number from the "Our projects" label.
- Keep the existing client list below unless told otherwise.
- Data: a `projects` array `{ title, info, images[] }`. Use placeholders where photos are missing.

## 3. Testimonials
Reference: `reference/testimonials-layout.png` (layout only; do not copy its colours, text or photo)
- Centred heading. One testimonial per slide: project name, quote and client name on the left; photo or video on the right (4:5, rounded).
- Previous/next buttons at the sides, swipe on touch, arrow keys. No autoplay.
- Mobile: media on top, text below, buttons underneath.
- Data: `{ project, quote, client, media: { type: "image" | "video", src, poster? } }`.
- Videos: controls, `playsInline`, no autoplay; pause when the slide changes.
- Use 3 marked placeholders until real content is supplied.

## 4. Instagram Reels
- Round the corners of every reel tile and the centre box (`rounded-xl`), keeping the current gaps.
- Each of the centre column's three pieces is rounded on its own; add the same small gap between them so the corners read cleanly.

## 5. Footer (upper "Experience centre" part)
Reference: `reference/footer-split.png` (the red line marks the split)
- Two columns on desktop, stacked on mobile. The lower link row and large wordmark stay as they are.
- Left: background image of plaster work or a finished lime wall (use an existing asset) with a dark tint strong enough for text.
  Inside it: label, a smaller heading (about `clamp(2rem,3.5vw,3.25rem)`), then the address and the contact details SIDE BY SIDE (stacked on mobile). Make the address smaller (about `text-base`) so neither dominates.
- Right: enquiry form with Name, Email, Phone number, Enquiry message. Theme colours, visible labels, rounded fields, required fields with inline validation, and a `CornerButton` submit that really submits the form.
- Sending: use an existing form backend if the project has one. If not, open a pre-filled email to the address already in `contact`, say that the visitor still needs to press send, and tell the owner a form service is needed. Never show "sent" unless it was.
- Keep the `#contact` anchor so "Book a visit" links still work.
