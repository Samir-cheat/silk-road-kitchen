# Phase 2 Plan — Menu & Dish Details

## Task Group 1: UML Models & Menu Data
1. Create `src/types/models.ts` implementing `BookingStatus`, `Customer`, `Table`, `MenuCategory`, `MenuItem`, `OrderItem`, `PreOrder`, and `Booking`.
2. Create `src/utils/format.ts` with `formatUZS(amount)` and time helper utilities.
3. Create `src/data/menuItems.ts` with 6 authentic Uzbek dishes using the generated photos in `assets/images/`.

## Task Group 2: Menu Screen
1. Build `app/(tabs)/menu.tsx` matching `docs/wireframes/menu.png`.
2. Add category filter chips (`All`, `Main Dishes`, `Salads`, `Starters`, `Drinks`).
3. Group dish cards by category showing photo, name, prep time, and price in UZS.
4. Show a bottom sticky **View pre-order** bar whenever at least 1 dish is in the pre-order draft.

## Task Group 3: Dish Details Screen
1. Build `app/dish/[id].tsx` matching `docs/wireframes/dish-details.png`.
2. Show large photo, category pill, dish name, price in UZS, prep time, and description.
3. Add accessible `− / +` quantity stepper and **Add to pre-order** button displaying live subtotal.
