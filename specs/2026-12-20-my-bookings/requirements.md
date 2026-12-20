# Phase 5 Requirements — My Bookings

## Scope
Show all saved bookings, clearly communicate status, display pre-order dish quantities for kitchen alignment, and let guests cancel a reservation.

## Decisions
- Status pills use both distinct colors and clear text labels (`Confirmed`, `Requested`, `Cancelled`) so they are accessible.
- Pre-seed one cancelled past booking only if none are saved? No — pre-seed 1 example upcoming **Confirmed** booking? Better: seed the busy Friday/Saturday bookings for table availability, and show the user's own confirmed bookings in **My Bookings** (plus 1 realistic sample confirmed booking so the screen immediately demonstrates the layout and cancel flow cleanly!).
- Cancellations persist immediately in AsyncStorage and free up that table slot in `bookingService`.

## Context
References `docs/wireframes/my-bookings.png` and `Booking.cancel()` in `docs/uml/class-diagram.png`.
