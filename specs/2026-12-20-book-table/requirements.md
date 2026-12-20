# Phase 3 Requirements — Book a Table

## Scope
Implement table availability checking, alternative time suggestions, and guest contact entry before pre-ordering or confirming.

## Decisions
- Pre-seed realistic Friday/Saturday bookings so guests can test both available slots (e.g., `Fri 19:00` for 4 guests → Table free) and fully booked slots (e.g., `Sat 20:00` for 4 guests → suggests free alternative times such as `18:00` or `21:00`).
- Follow the `alt [table found] / [no free table]` logic from `docs/uml/sequence-diagram.png`.
- Store selected slot and customer details in `BookingContext` draft state.

## Context
References `docs/wireframes/book-table.png`, `docs/wireframes/user-flow.png`, and `docs/uml/sequence-diagram.png`.
