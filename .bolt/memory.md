# Project memory

## Product intent & audience

- Website for "HN Craft India", likely a handicrafts/Indian crafts brand.
- Homepage includes brand story sections such as "Why HN Craft India".
- Audience likely includes buyers of Indian handcrafted products.

## Brand personality & voice

- Conversational Hindi used between user and assistant (Devanagari responses acceptable).
- Brand tone: craft-focused, authentic, production-grade presentation.

## Visual design & UX direction

- Home page has a "Why HN Craft India" section with a two-column layout: content on the left, visuals on the right.
- Right-side visual area previously held a 4-photo grid; now replaced with a single card image (`card copy.jpeg`).
- Card image must render with correct proportions on both mobile and desktop.
- Layout and content outside the replaced section must remain unchanged.
- Vite + React + Tailwind CSS stack; icons via `lucide-react`; imports via `@/` path alias.

## Decisions, constraints & rationale

- Replaced 4-photo grid in "Why HN Craft India" section with user-provided card image.
- Kept rest of home page layout/content identical per user instruction.
- Card image responsive across breakpoints.

## Open questions & assumptions

- Exact product catalog scope and additional pages (e.g., shop, product detail, about, contact) not yet confirmed.
- Card image is assumed final asset; if a higher-res or editable version is needed later, swap path.
- No backend or data source confirmed yet; current edits are layout/asset only.