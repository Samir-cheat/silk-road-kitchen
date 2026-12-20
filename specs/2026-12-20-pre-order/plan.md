# Phase 4 Plan — Pre-order & Booking Confirmed

## Task Group 1: Booking Context & Persistence
1. Create `src/context/BookingContext.tsx` managing `draftSlot`, `draftCustomer`, `preOrderItems`, and persisted `bookings` saved via `@react-native-async-storage/async-storage`.
2. Include `confirmCurrentBooking()` returning the created `Booking` with generated confirmation code (e.g., `SRK-4821`).

## Task Group 2: Pre-order Screen
1. Build `app/pre-order.tsx` matching `docs/wireframes/pre-order.png`.
2. Show reserved slot summary (date, time, guests, table number).
3. Show each pre-ordered dish with quantity `− / +` buttons, unit price, prep time, and subtotal.
4. Show total in UZS, **calculated kitchen start time** (`bookingTime - max(prepTimeMinutes)`), and Malika's 2-hour notice indicator.
5. Add **+ Add another dish** button and **Confirm booking** primary button.

## Task Group 3: Booking Confirmed Screen
1. Build `app/booking-confirmed.tsx` matching `docs/wireframes/booking-confirmed.png`.
2. Show success icon, confirmation code, table/date/time/guests, itemized pre-order list, total in UZS, and kitchen start time.
3. Add **View My Bookings** and **Back to Home** buttons.
