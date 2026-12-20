# Silk Road Kitchen — Mobile App

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday evenings every table is taken, and guests wait 40 minutes for plov that takes an hour to cook. This mobile app lets guests browse the menu, book a table, and pre-order dishes so the food is ready when they arrive.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come, and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons, few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time, and know for sure that my table is booked."

## Project structure

```text
silk-road-kitchen/
  README.md                  # stakeholder input & run guide
  AGENTS.md                  # rules for coding agents
  docs/
    wireframes/              # wireframes & user flow diagram
    uml/                     # class diagram & sequence diagram
    screenshots/             # app screenshots for eClass
  specs/
    mission.md               # constitution: why, who, scope, success
    tech-stack.md            # constitution: stack, styling, data model
    roadmap.md               # constitution: 5 completed phases
    2026-12-20-home-screen/
    2026-12-20-menu/
    2026-12-20-book-table/
    2026-12-20-pre-order/
    2026-12-20-my-bookings/
  app/                       # Expo Router screens
  src/                       # types, mock data, booking service, context, theme
  assets/images/             # restaurant & Uzbek dish photography
```

## Running the app

```bash
npm install
npx expo start
```

- Press `w` to open in a web browser, or scan the QR code with **Expo Go** on Android / iPhone.
- Type-check: `npx tsc --noEmit`
- Web export: `npx expo export --platform web`

## How to verify the main user flow

1. **Home** — view hero photo, opening hours (`11:00–23:00`), and large **Book a table** / **View menu** buttons.
2. **Menu & Dish details** — browse dishes grouped by category (Main, Salads, Starters, Drinks), tap **Wedding Plov** or **Achichuk Salad**, adjust quantity, and add to pre-order.
3. **Book a table** — select date (e.g., Friday), time (`19:00`), and guests (`4`). Tap **Check table availability**. Notice that if a slot is fully booked, the app suggests free alternative times (try `Sat 20:00` for 4+ guests to see the unavailable fallback).
4. **Pre-order** — review chosen dishes (e.g., 1 × Wedding Plov + 2 × Achichuk Salad), check total (`99 000 UZS`) and kitchen start time (`18:00`), and enter guest name + phone number to confirm.
5. **Booking confirmed** — view confirmation code (e.g., `SRK-4821`), table number, pre-order summary, and kitchen start time.
6. **My Bookings** — view all saved bookings (persisted with AsyncStorage on device/web), inspect their status (`confirmed` / `cancelled`), or cancel a booking.
