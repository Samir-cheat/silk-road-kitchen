import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  AvailabilityResult,
  Booking,
  BookingDraft,
  MenuItem,
  OrderItem,
} from '../types/models';
import {
  INITIAL_USER_BOOKINGS,
  RESTAURANT_OCCUPIED_BOOKINGS,
} from '../data/tables';
import { MENU_ITEMS } from '../data/menuItems';
import {
  calculateKitchenStartTime,
  checkSlotAvailability,
  generateConfirmationCode,
} from '../services/bookingService';

const STORAGE_KEY = '@silk_road_kitchen_bookings_v1';

const DEFAULT_DRAFT: BookingDraft = {
  date: '2026-12-25',
  dateLabel: 'Fri, Dec 25',
  time: '19:00',
  guests: 4,
  tableNumber: null,
  customerName: '',
  customerPhone: '',
};

interface BookingContextValue {
  bookings: Booking[];
  draft: BookingDraft;
  preOrderItems: OrderItem[];
  lastConfirmedBooking: Booking | null;
  updateDraft: (patch: Partial<BookingDraft>) => void;
  checkAvailability: (date: string, time: string, guests: number) => AvailabilityResult;
  addDishToPreOrder: (menuItem: MenuItem, quantity: number) => void;
  updateDishQuantity: (menuItemId: string, quantity: number) => void;
  clearPreOrder: () => void;
  confirmCurrentBooking: () => Booking | null;
  cancelBooking: (bookingId: string) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

function hydrateBookings(raw: Booking[]): Booking[] {
  // Re-attach local image references after JSON deserialization
  return raw.map((b) => {
    if (!b.preOrder) return b;
    return {
      ...b,
      preOrder: {
        ...b.preOrder,
        items: b.preOrder.items
          .map((item) => {
            const matched = MENU_ITEMS.find((m) => m.id === item.menuItem.id);
            if (!matched) return null;
            return { menuItem: matched, quantity: item.quantity };
          })
          .filter((x): x is OrderItem => x !== null),
      },
    };
  });
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_USER_BOOKINGS);
  const [draft, setDraft] = useState<BookingDraft>(DEFAULT_DRAFT);
  const [preOrderItems, setPreOrderItems] = useState<OrderItem[]>([]);
  const [lastConfirmedBooking, setLastConfirmedBooking] = useState<Booking | null>(
    null
  );
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        if (value) {
          const parsed = JSON.parse(value) as Booking[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setBookings(hydrateBookings(parsed));
          }
        }
      })
      .catch(() => {
        // Fallback silently to initial sample bookings
      })
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(bookings)).catch(() => {
      // Ignore storage write errors on restricted environments
    });
  }, [bookings, loaded]);

  const allOccupiedBookings = [...RESTAURANT_OCCUPIED_BOOKINGS, ...bookings];

  function updateDraft(patch: Partial<BookingDraft>) {
    setDraft((prev) => ({ ...prev, ...patch }));
  }

  function checkAvailability(date: string, time: string, guests: number) {
    return checkSlotAvailability(date, time, guests, allOccupiedBookings);
  }

  function addDishToPreOrder(menuItem: MenuItem, quantity: number) {
    if (quantity <= 0) return;
    setPreOrderItems((prev) => {
      const existing = prev.find((item) => item.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map((item) =>
          item.menuItem.id === menuItem.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { menuItem, quantity }];
    });
  }

  function updateDishQuantity(menuItemId: string, quantity: number) {
    if (quantity <= 0) {
      setPreOrderItems((prev) => prev.filter((item) => item.menuItem.id !== menuItemId));
      return;
    }
    setPreOrderItems((prev) =>
      prev.map((item) =>
        item.menuItem.id === menuItemId ? { ...item, quantity } : item
      )
    );
  }

  function clearPreOrder() {
    setPreOrderItems([]);
  }

  function confirmCurrentBooking(): Booking | null {
    const result = checkSlotAvailability(
      draft.date,
      draft.time,
      draft.guests,
      allOccupiedBookings
    );
    if (!result.available || !result.table) {
      return null;
    }

    const code = generateConfirmationCode();
    const kitchenStartTime = calculateKitchenStartTime(draft.time, preOrderItems);
    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      confirmationCode: code,
      customer: {
        name: draft.customerName.trim() || 'Guest',
        phone: draft.customerPhone.trim() || '+998 90 000 00 00',
      },
      tableNumber: result.table.number,
      date: draft.date,
      dateLabel: draft.dateLabel,
      time: draft.time,
      guests: draft.guests,
      status: 'confirmed',
      preOrder:
        preOrderItems.length > 0
          ? {
              id: `po-${Date.now()}`,
              createdAt: new Date().toISOString(),
              items: [...preOrderItems],
            }
          : null,
      kitchenStartTime,
    };

    setBookings((prev) => [newBooking, ...prev]);
    setLastConfirmedBooking(newBooking);
    setPreOrderItems([]);
    setDraft((prev) => ({ ...prev, tableNumber: null }));
    return newBooking;
  }

  function cancelBooking(bookingId: string) {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );
  }

  return (
    <BookingContext.Provider
      value={{
        bookings,
        draft,
        preOrderItems,
        lastConfirmedBooking,
        updateDraft,
        checkAvailability,
        addDishToPreOrder,
        updateDishQuantity,
        clearPreOrder,
        confirmCurrentBooking,
        cancelBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used inside BookingProvider');
  }
  return ctx;
}
