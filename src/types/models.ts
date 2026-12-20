import { ImageSourcePropType } from 'react-native';

/**
 * Matches docs/uml/class-diagram.png
 */
export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export type MenuCategory = 'Main Dishes' | 'Salads' | 'Starters' | 'Drinks';

export interface Customer {
  name: string;
  phone: string;
}

export interface Table {
  number: number;
  seats: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;           // Price in UZS
  prepTimeMinutes: number; // Preparation time in minutes
  description: string;
  image: ImageSourcePropType;
}

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface PreOrder {
  id: string;
  createdAt: string;
  items: OrderItem[];
}

export interface Booking {
  id: string;
  confirmationCode: string;
  customer: Customer;
  tableNumber: number;
  date: string;            // e.g. '2026-12-25'
  dateLabel: string;       // e.g. 'Fri, Dec 25'
  time: string;            // e.g. '19:00'
  guests: number;
  status: BookingStatus;
  preOrder: PreOrder | null;
  kitchenStartTime: string | null;
}

export interface AvailabilityResult {
  available: boolean;
  table: Table | null;
  suggestedTimes: string[];
}

export interface BookingDraft {
  date: string;
  dateLabel: string;
  time: string;
  guests: number;
  tableNumber: number | null;
  customerName: string;
  customerPhone: string;
}
