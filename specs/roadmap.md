# Roadmap

Phases are small: each one is a slice of the app that can be built, checked, and merged on its own.

## Phase 1 — Home screen
- [x] Configure clean Expo Router tab layout (Home, Menu, My Bookings)
- [x] Create shared theme tokens (`src/constants/theme.ts`) and reusable accessible button/UI styles (min 56px height, 18pt text)
- [x] Home screen matching `docs/wireframes/home.png`: restaurant name, hero photo, opening hours (`11:00–23:00`), 2-hour pre-order notice, **Book a table** and **View menu** buttons

## Phase 2 — Menu
- [x] Data types (`src/types/models.ts`) matching `docs/uml/class-diagram.png`
- [x] Mock data for menu items (`src/data/menuItems.ts`) with real dish photography, category, price in UZS, prep time in minutes
- [x] Menu screen (`app/(tabs)/menu.tsx`) grouped by category with category filter pills, photo, name, prep time, and price in UZS
- [x] Dish details screen (`app/dish/[id].tsx`) with photo, description, prep time, quantity stepper, and **Add to pre-order** button

## Phase 3 — Book a table
- [x] Mock table data (`src/data/tables.ts`) and `bookingService` (`src/services/bookingService.ts`) following `docs/uml/sequence-diagram.png`
- [x] `findFreeTable(date, time, guests)` checking `isFree(date, time)` and returning alternative free times when full
- [x] Book a table screen (`app/book-table.tsx`) with date selector, time slots, guest stepper, availability check result (including unavailable slot fallback), guest name/phone fields, and **Continue to pre-order** button

## Phase 4 — Pre-order & Booking Confirmation
- [x] Shared `BookingContext` (`src/context/BookingContext.tsx`) managing the active booking draft, pre-order items, and saved bookings with AsyncStorage persistence
- [x] Pre-order screen (`app/pre-order.tsx`) showing booking slot, chosen dishes with `− / +` quantity controls, subtotals, total in UZS, 2-hour advance notice check, calculated kitchen start time, and **Confirm booking** button
- [x] Booking confirmed screen (`app/booking-confirmed.tsx`) showing confirmation code (e.g., `SRK-4821`), table number, pre-order breakdown, kitchen start time, and buttons to **View My Bookings** or **Back to Home**

## Phase 5 — My Bookings
- [x] My Bookings screen (`app/(tabs)/bookings.tsx`) displaying saved bookings with status pill (`confirmed`, `requested`, `cancelled`), date/time/guests/table, pre-order dish quantities, total in UZS, and kitchen start time
- [x] Cancel booking action with confirmation state update (status → `cancelled`) persisted in AsyncStorage
- [x] Empty state with large **Book a table** button when no bookings exist

Later (not planned yet): online payment, reviews, loyalty points, live kitchen tablet view.
