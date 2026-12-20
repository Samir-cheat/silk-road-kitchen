# Phase 3 Plan — Book a Table

## Task Group 1: Table Data & Booking Service
1. Create `src/data/tables.ts` with restaurant tables (2, 4, 6, and 8 seats).
2. Create `src/services/bookingService.ts` implementing `isTableFree`, `findFreeTable`, `suggestAlternativeTimes`, `calculatePreOrderTotal`, `calculateKitchenStartTime`, `generateConfirmationCode`, and `isAtLeastTwoHoursAhead`.

## Task Group 2: Book a Table Screen
1. Build `app/book-table.tsx` matching `docs/wireframes/book-table.png`.
2. Provide selectable dates (upcoming days including Friday and Saturday), time slots (`17:00`–`22:00`), and guest count stepper (`1`–`8`).
3. Add **Check table availability** button displaying either the assigned free table or alternative free times when the slot is full (`alt` frame in `docs/uml/sequence-diagram.png`).
4. Add Guest Name and Phone Number inputs, and **Continue to pre-order** primary button.
