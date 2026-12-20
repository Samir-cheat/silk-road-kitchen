import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { BookingProvider } from '../src/context/BookingContext';
import { Colors } from '../src/constants/theme';

export default function RootLayout() {
  return (
    <BookingProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.surface },
          headerTintColor: Colors.text,
          headerTitleStyle: { fontWeight: '700', fontSize: 19 },
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="dish/[id]"
          options={{ title: 'Dish Details', headerBackTitle: 'Menu' }}
        />
        <Stack.Screen
          name="book-table"
          options={{ title: 'Book a Table', headerBackTitle: 'Back' }}
        />
        <Stack.Screen
          name="pre-order"
          options={{ title: 'Pre-order', headerBackTitle: 'Back' }}
        />
        <Stack.Screen
          name="booking-confirmed"
          options={{
            title: 'Booking Confirmed',
            headerBackVisible: false,
            gestureEnabled: false,
          }}
        />
      </Stack>
    </BookingProvider>
  );
}
