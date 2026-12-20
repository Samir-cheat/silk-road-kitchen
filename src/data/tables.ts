import { Booking, Table } from '../types/models';
import { MENU_ITEMS } from './menuItems';

export const TABLES: Table[] = [
  { number: 1, seats: 2 },
  { number: 2, seats: 2 },
  { number: 3, seats: 4 },
  { number: 4, seats: 4 },
  { number: 5, seats: 6 },
  { number: 6, seats: 8 },
];

const plov = MENU_ITEMS[0];
const achichuk = MENU_ITEMS[3];

/**
 * Other guests' existing reservations (used for realistic availability checking).
 * Notice:
 * - Fri, Dec 25 at 19:00 for 4 guests IS available (Table 4 is free).
 * - Sat, Dec 26 at 20:00 for 4+ guests is FULL (Tables 3, 4, 5, 6 are booked),
 *   so trying Sat 20:00 demonstrates the alternative-time suggestion flow!
 */
export const RESTAURANT_OCCUPIED_BOOKINGS: Booking[] = [
  {
    id: 'occ-1',
    confirmationCode: 'SRK-1102',
    customer: { name: 'Dilnoza Karimova', phone: '+998 90 400 11 22' },
    tableNumber: 3,
    date: '2026-12-25',
    dateLabel: 'Fri, Dec 25',
    time: '19:00',
    guests: 4,
    status: 'confirmed',
    preOrder: null,
    kitchenStartTime: null,
  },
  // Saturday 20:00 — all tables with >= 4 seats are reserved
  {
    id: 'occ-2',
    confirmationCode: 'SRK-2201',
    customer: { name: 'Rustam Saidov', phone: '+998 93 511 20 30' },
    tableNumber: 3,
    date: '2026-12-26',
    dateLabel: 'Sat, Dec 26',
    time: '20:00',
    guests: 4,
    status: 'confirmed',
    preOrder: null,
    kitchenStartTime: null,
  },
  {
    id: 'occ-3',
    confirmationCode: 'SRK-2202',
    customer: { name: 'Madina Yusufova', phone: '+998 91 777 45 12' },
    tableNumber: 4,
    date: '2026-12-26',
    dateLabel: 'Sat, Dec 26',
    time: '20:00',
    guests: 4,
    status: 'confirmed',
    preOrder: null,
    kitchenStartTime: null,
  },
  {
    id: 'occ-4',
    confirmationCode: 'SRK-2203',
    customer: { name: 'Otabek Rakhimov', phone: '+998 94 234 98 76' },
    tableNumber: 5,
    date: '2026-12-26',
    dateLabel: 'Sat, Dec 26',
    time: '20:00',
    guests: 6,
    status: 'confirmed',
    preOrder: null,
    kitchenStartTime: null,
  },
  {
    id: 'occ-5',
    confirmationCode: 'SRK-2204',
    customer: { name: 'Sardor Tursunov', phone: '+998 99 812 00 44' },
    tableNumber: 6,
    date: '2026-12-26',
    dateLabel: 'Sat, Dec 26',
    time: '20:00',
    guests: 8,
    status: 'confirmed',
    preOrder: null,
    kitchenStartTime: null,
  },
];

/**
 * Sample user bookings seeded into My Bookings on first launch so the guest
 * immediately sees a clear example of a confirmed reservation with pre-order.
 */
export const INITIAL_USER_BOOKINGS: Booking[] = [
  {
    id: 'sample-1',
    confirmationCode: 'SRK-3104',
    customer: { name: 'Karim Alimov', phone: '+998 90 123 45 67' },
    tableNumber: 5,
    date: '2026-12-24',
    dateLabel: 'Thu, Dec 24',
    time: '18:00',
    guests: 4,
    status: 'confirmed',
    preOrder: {
      id: 'po-sample-1',
      createdAt: '2026-12-20T12:00:00Z',
      items: [
        { menuItem: plov, quantity: 1 },
        { menuItem: achichuk, quantity: 2 },
      ],
    },
    kitchenStartTime: '17:00',
  },
];
