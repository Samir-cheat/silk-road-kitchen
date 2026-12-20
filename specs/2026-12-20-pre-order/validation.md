# Phase 4 Validation — Pre-order & Booking Confirmed

- [ ] Pre-order screen shows every chosen dish, quantity controls (`− / +`), subtotal, and total in UZS.
- [ ] For 1 × Wedding Plov (60 min) and 2 × Achichuk Salad (10 min) at 19:00, total is `99 000 UZS` and kitchen start time is `18:00`.
- [ ] Removing an item to quantity 0 deletes it cleanly from the pre-order.
- [ ] Tapping **Confirm booking** saves the booking with status `confirmed`, sends mock kitchen payload, and navigates to Booking Confirmed.
- [ ] Booking Confirmed displays the confirmation code, table number, date/time/guests, dishes, total, and kitchen start time.
- [ ] `npx tsc --noEmit` passes with zero errors.
