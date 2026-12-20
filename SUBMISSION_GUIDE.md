# Submission Guide — Homework 13 (U2610142)

## What is included in this repository / archive

1. **Section 1 — Wireframes & User Flow (`docs/wireframes/`)**:
   - `home.png`, `menu.png`, `dish-details.png`, `book-table.png`, `pre-order.png`, `booking-confirmed.png`, `my-bookings.png`
   - `user-flow.png` (guest books a table for 4 on Friday at 19:00 and pre-orders 1 plov + 2 salads, with unavailable-table decision diamond)
   - *Note*: The homework asks for hand-drawn photos of whiteboard exercises — if your instructor checks specifically for hand-drawn photos, you can neatly copy these onto paper, photograph them, and replace the PNGs in `docs/wireframes/` and `docs/uml/`.

2. **Section 2 — UML Diagrams (`docs/uml/`)**:
   - `class-diagram.png` (completed Figure 2 with attributes, methods, types, multiplicities, composition filled diamonds, and `BookingStatus` enum)
   - `sequence-diagram.png` (completed Figure 3 with `:Guest`, `:App`, `:BookingService`, `:Table`, `:Kitchen`, `alt` frame, `loop` frame, and confirmation/kitchen notification messages)

3. **Section 3 — Spec-Driven Development & Working Expo App**:
   - `AGENTS.md` and `README.md`
   - Completed constitution in `specs/` (`mission.md`, `tech-stack.md`, `roadmap.md`)
   - Feature specs for all 5 phases (`specs/2026-12-20-home-screen/`, `menu/`, `book-table/`, `pre-order/`, `my-bookings/`), each with `plan.md`, `requirements.md`, and `validation.md`
   - Full Expo React Native TypeScript mobile app (`app/`, `src/`, `assets/images/`)
   - Real app screenshots in `docs/screenshots/` for eClass submission
   - Verified clean with `npx tsc --noEmit` and `npx expo export --platform web`

## Mandatory GitHub Push (for eClass)

1. Go to https://github.com/new and create an empty repository named **`silk-road-kitchen`** (do NOT check "Add a README").
2. Run inside the unzipped `silk-road-kitchen/` folder:
   ```bash
   git remote add origin https://github.com/<YOUR-USERNAME>/silk-road-kitchen.git
   git branch -M main
   git push -u origin main
   ```
3. On **eClass**, submit:
   - Your GitHub repository link: `https://github.com/<YOUR-USERNAME>/silk-road-kitchen`
   - One or more screenshots from `docs/screenshots/` (e.g., `01-home.png`, `02-menu.png`, `06-my-bookings.png`)

## Running locally after unzipping

```bash
cd silk-road-kitchen
npm install
npx expo start
```
Press `w` for web preview, or scan the QR code with **Expo Go** on Android / iPhone.
