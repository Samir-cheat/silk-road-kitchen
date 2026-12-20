# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript (strict mode) | Types catch mistakes early, match the UML class diagram directly, and keep code readable for first-year students |
| Framework | React Native with **Expo** | One codebase for Android, iPhone, and web preview (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs + stack screens) | Comes with the Expo template and mirrors our screen map cleanly |
| Data | Local mock data in `src/data/` (`menuItems.ts`, `tables.ts`, `initialBookings.ts`) | Fast, works offline with no server setup required for the MVP |
| Saving bookings | `@react-native-async-storage/async-storage` | Persists bookings across app reloads on Android, iPhone, and web localStorage |
| Styling | React Native `StyleSheet` with shared theme tokens in `src/constants/theme.ts` | Clean warm Uzbek palette (terracotta `#A8422D`, cobalt `#1F4E79`, warm cream `#FBF7F0`, saffron `#D99126`), min 56px button height, min 18pt button text, high contrast for Aziza's parents |
| Icons | `@expo/vector-icons` (Ionicons) | Bundled with Expo; clear recognizable icons for tabs and actions |

## Data model
The data model in `src/types/models.ts` and `src/services/bookingService.ts` follows `docs/uml/class-diagram.png`:
- **`BookingStatus`**: `'requested' | 'confirmed' | 'cancelled'`
- **`Customer`**: `{ name: string; phone: string }`
- **`Table`**: `{ number: number; seats: number }` with `isTableFree(table, date, time, existingBookings): boolean`
- **`MenuItem`**: `{ id: string; name: string; category: MenuCategory; price: number; prepTimeMinutes: number; description: string; image: ImageSourcePropType }`
- **`OrderItem`**: `{ menuItem: MenuItem; quantity: number }` with `getItemSubtotal(item): number`
- **`PreOrder`**: `{ id: string; createdAt: string; items: OrderItem[] }` with `getPreOrderTotal(preOrder): number` and `getKitchenStartTime(bookingTime, preOrder): string`
- **`Booking`**: `{ id: string; confirmationCode: string; customer: Customer; tableNumber: number; date: string; time: string; guests: number; status: BookingStatus; preOrder: PreOrder | null }`

## Accessibility & UX Standards
- All primary buttons are at least **56 px high** with **18 pt bold text**.
- Clear UZS currency formatting with thin spaces (`55 000 UZS`).
- Minimum body text size **16 pt** with high contrast (`#1F1A17` on `#FFFFFF` / `#FBF7F0`).
- Clear status pills (`Confirmed`, `Requested`, `Cancelled`) with both color and text label.

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app, or press `w` to open in a web browser.
- `npx tsc --noEmit` to type-check.
- `npx expo export --platform web` to verify the web bundle compiles cleanly.

## What we are not using
- No backend server, REST API, or cloud database in the first version
- No third-party state management library (React Context + hooks keeps it simple for first-year students)
- No payment SDK or authentication provider
- No CSS-in-JS or Tailwind runtime (plain React Native `StyleSheet`)
