# Phase 1 Plan — Home Screen

## Task Group 1: Project Theme & Layout
1. Create `src/constants/theme.ts` with Silk Road Kitchen colors, typography, spacing, and 56px minimum button height tokens.
2. Create `src/components/BigButton.tsx` reusable accessible button (min 56px height, 18pt bold label).
3. Configure `app/_layout.tsx` and `app/(tabs)/_layout.tsx` with bottom tabs: **Home**, **Menu**, **My Bookings**.

## Task Group 2: Home Screen UI
1. Build `app/(tabs)/index.tsx` matching `docs/wireframes/home.png`.
2. Show restaurant title ("Silk Road Kitchen"), hero photograph (`assets/images/hero-restaurant.jpg`), opening hours ("Open daily 11:00–23:00"), Tashkent subtitle, and 2-hour pre-order info banner.
3. Add primary **Book a table** button linking to `/book-table` and secondary **View menu** button linking to `/(tabs)/menu`.
