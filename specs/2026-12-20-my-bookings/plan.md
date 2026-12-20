# Phase 5 Plan — My Bookings

## Task Group 1: My Bookings Screen
1. Build `app/(tabs)/bookings.tsx` matching `docs/wireframes/my-bookings.png`.
2. Render each saved booking card with confirmation code, status pill (`Confirmed`, `Requested`, `Cancelled`), date, time, guest count, table number, and kitchen start time.
3. Show itemized pre-order dishes and total in UZS when present.
4. Provide **Cancel booking** button on active bookings that sets status to `cancelled` and persists via AsyncStorage.
5. Add **+ Book another table** button at bottom and empty state when there are no bookings.
