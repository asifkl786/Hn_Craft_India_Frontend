# Project memory

## Product intent & audience

- Website for "HN Craft India", an Indian crafts-related brand.
- Confirmed pages: Home, Gallery, Products.
- Content includes brand story ("Why HN Craft India") and "Machines in Action" videos — suggests products may include crafting machines/tools or machinery used in craft production.
- Audience likely includes buyers/visitors interested in Indian craft products and related machinery.

## Brand personality & voice

- Conversational Hindi used between user and assistant (Devanagari + Roman Hindi mix acceptable).
- Brand tone: craft-focused, authentic, production-grade presentation.

## Visual design & UX direction

- Vite + React + Tailwind CSS stack; icons via `lucide-react`; imports via `@/` path alias.
- Home page "Why HN Craft India" section: two-column layout, content left, single card image right (responsive).
- Shared video section component ("Machines in Action") used across Home, Gallery, and Products pages.
- Video section: 2-column grid on mobile and desktop; native play controls enabled; section title varies per page context.
- Reusable/shared section components preferred over per-page duplication.

## Decisions, constraints & rationale

- Replaced 4-photo grid in "Why HN Craft India" with user-provided card image; rest of Home layout unchanged.
- Created shared video section component and added to Home, Gallery, and Products per user request.
- 4 unique videos used (from 5 provided files — "vedio1 copy.mp4" and "vedio1.mp4" are duplicates).
- Build verified after video section integration.

## Open questions & assumptions

- Exact product catalog scope and nature of "Machines" (crafting tools vs. products) not fully clarified.
- Additional pages beyond Home/Gallery/Products (e.g., About, Contact) not yet confirmed.
- Card image assumed final asset; swap path if higher-res version needed.
- No backend or data source confirmed; current edits are layout/asset/component only.
- Video asset filenames and paths assumed stable; may need optimization or hosting strategy later.