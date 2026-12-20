import {
  AvailabilityResult,
  Booking,
  OrderItem,
  Table,
} from '../types/models';
import { TABLES } from '../data/tables';
import { TIME_SLOTS, minutesToTime, timeToMinutes } from '../utils/format';

/**
 * Corresponds to Table.isFree(date, time): bool in docs/uml/class-diagram.png
 */
export function isTableFree(
  table: Table,
  date: string,
  time: string,
  allBookings: Booking[]
): boolean {
  return !allBookings.some(
    (b) =>
      b.status !== 'cancelled' &&
      b.tableNumber === table.number &&
      b.date === date &&
      b.time === time
  );
}

/**
 * Corresponds to BookingService.findFreeTable(date, time, guests)
 * in docs/uml/sequence-diagram.png
 */
export function findFreeTable(
  date: string,
  time: string,
  guests: number,
  allBookings: Booking[]
): Table | null {
  const suitable = TABLES.filter((t) => t.seats >= guests).sort(
    (a, b) => a.seats - b.seats
  );
  for (const table of suitable) {
    if (isTableFree(table, date, time, allBookings)) {
      return table;
    }
  }
  return null;
}

/**
 * Suggests alternative free time slots on the same date when no table is free.
 */
export function suggestAlternativeTimes(
  date: string,
  guests: number,
  excludeTime: string,
  allBookings: Booking[]
): string[] {
  return TIME_SLOTS.filter(
    (slot) => slot !== excludeTime && findFreeTable(date, slot, guests, allBookings) !== null
  );
}

/**
 * Combined check implementing the alt [table found] / [no free table] frame.
 */
export function checkSlotAvailability(
  date: string,
  time: string,
  guests: number,
  allBookings: Booking[]
): AvailabilityResult {
  const table = findFreeTable(date, time, guests, allBookings);
  if (table) {
    return { available: true, table, suggestedTimes: [] };
  }
  return {
    available: false,
    table: null,
    suggestedTimes: suggestAlternativeTimes(date, guests, time, allBookings),
  };
}

/**
 * OrderItem.subtotal(): int
 */
export function calculateOrderItemSubtotal(item: OrderItem): number {
  return item.menuItem.price * item.quantity;
}

/**
 * PreOrder.total(): int
 */
export function calculatePreOrderTotal(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + calculateOrderItemSubtotal(item), 0);
}

/**
 * PreOrder.kitchenStartTime(): Time
 * Calculates when Malika's kitchen must begin cooking so every dish is ready on arrival.
 */
export function calculateKitchenStartTime(
  bookingTime: string,
  items: OrderItem[]
): string | null {
  if (items.length === 0) return null;
  const maxPrep = Math.max(...items.map((item) => item.menuItem.prepTimeMinutes));
  return minutesToTime(timeToMinutes(bookingTime) - maxPrep);
}

/**
 * Generates a readable confirmation code such as SRK-4821.
 */
export function generateConfirmationCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `SRK-${num}`;
}

/**
 * Builds a structured kitchen notification summary for head chef Malika.
 */
export function formatKitchenSummary(booking: Booking): string {
  if (!booking.preOrder || booking.preOrder.items.length === 0) {
    return `Booking ${booking.confirmationCode}: Table ${booking.tableNumber}, ${booking.dateLabel} ${booking.time}, no pre-order.`;
  }
  const dishes = booking.preOrder.items
    .map((item) => `${item.quantity}x ${item.menuItem.name}`)
    .join(', ');
  return `Booking ${booking.confirmationCode}: Table ${booking.tableNumber}, ${booking.dateLabel} ${booking.time} — Start cooking at ${booking.kitchenStartTime}: ${dishes}`;
}
