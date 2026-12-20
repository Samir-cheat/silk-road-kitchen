# Phase 4 Requirements — Pre-order & Booking Confirmed

## Scope
Complete the pre-order review, kitchen start time calculation, booking confirmation, and confirmation summary screen.

## Decisions
- Pre-order total = sum of `quantity * menuItem.price` in UZS.
- Kitchen start time = `bookingTime - max(prepTimeMinutes)` (e.g., 19:00 − 60 min for Wedding Plov = **18:00**).
- Guests can confirm a booking with a pre-order (or book a table without dishes if they want, though the app clearly recommends pre-ordering).
- Confirmation code follows the format `SRK-XXXX`.
- Confirmation screen explicitly reassures the guest: *"Your table is booked!"*.

## Context
References `docs/wireframes/pre-order.png`, `docs/wireframes/booking-confirmed.png`, `PreOrder` in `docs/uml/class-diagram.png`, and step 5 of `docs/uml/sequence-diagram.png`.
