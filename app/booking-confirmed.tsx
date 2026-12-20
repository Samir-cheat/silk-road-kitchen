import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useBooking } from '../src/context/BookingContext';
import { calculatePreOrderTotal } from '../src/services/bookingService';
import { formatUZS } from '../src/utils/format';
import { BigButton } from '../src/components/BigButton';
import { Colors, Sizing } from '../src/constants/theme';

export default function BookingConfirmedScreen() {
  const { lastConfirmedBooking } = useBooking();

  if (!lastConfirmedBooking) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>No recent confirmation</Text>
        <BigButton
          title="Back to Home"
          onPress={() => router.replace('/(tabs)')}
        />
      </View>
    );
  }

  const total = lastConfirmedBooking.preOrder
    ? calculatePreOrderTotal(lastConfirmedBooking.preOrder.items)
    : 0;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.hero}>
        <View style={styles.checkCircle}>
          <Ionicons name="checkmark" size={44} color={Colors.success} />
        </View>
        <Text style={styles.title}>Your table is booked!</Text>
        <Text style={styles.subtitle}>
          The kitchen has received your reservation details.
        </Text>
        <View style={styles.codeBox}>
          <Text style={styles.codeLabel}>Confirmation code</Text>
          <Text style={styles.code}>{lastConfirmedBooking.confirmationCode}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Date &amp; Time</Text>
          <Text style={styles.rowValue}>
            {lastConfirmedBooking.dateLabel} · {lastConfirmedBooking.time}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Guests / Table</Text>
          <Text style={styles.rowValue}>
            {lastConfirmedBooking.guests} guests · Table{' '}
            {lastConfirmedBooking.tableNumber}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Guest</Text>
          <Text style={styles.rowValue}>
            {lastConfirmedBooking.customer.name}
          </Text>
        </View>

        {lastConfirmedBooking.preOrder &&
        lastConfirmedBooking.preOrder.items.length > 0 ? (
          <>
            <View style={styles.divider} />
            <Text style={styles.sectionHeading}>Pre-order summary</Text>
            {lastConfirmedBooking.preOrder.items.map((item) => (
              <View key={item.menuItem.id} style={styles.row}>
                <Text style={styles.itemLabel}>
                  {item.quantity} × {item.menuItem.name}
                </Text>
                <Text style={styles.itemValue}>
                  {formatUZS(item.quantity * item.menuItem.price)}
                </Text>
              </View>
            ))}
            <View style={styles.divider} />
            <View style={styles.row}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatUZS(total)}</Text>
            </View>
            <View style={styles.kitchenBox}>
              <Ionicons name="flame-outline" size={20} color={Colors.warning} />
              <Text style={styles.kitchenText}>
                Kitchen starts cooking at{' '}
                <Text style={{ fontWeight: '800' }}>
                  {lastConfirmedBooking.kitchenStartTime}
                </Text>
              </Text>
            </View>
          </>
        ) : null}
      </View>

      <View style={styles.actions}>
        <BigButton
          title="View My Bookings"
          variant="primary"
          onPress={() => router.replace('/(tabs)/bookings')}
        />
        <BigButton
          title="Back to Home"
          variant="outline"
          onPress={() => router.replace('/(tabs)')}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Sizing.pagePadding,
    paddingBottom: 36,
    gap: 18,
  },
  empty: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    gap: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  hero: {
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
  },
  checkCircle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: Colors.successBg,
    borderWidth: 3,
    borderColor: Colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  codeBox: {
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.cobalt,
    borderRadius: Sizing.radiusMd,
    paddingHorizontal: 28,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  codeLabel: {
    fontSize: 12,
    color: Colors.textMuted,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  code: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.cobalt,
    letterSpacing: 1,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Sizing.radiusMd,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  rowLabel: {
    fontSize: 15,
    color: Colors.textMuted,
    fontWeight: '600',
  },
  rowValue: {
    fontSize: 15,
    color: Colors.text,
    fontWeight: '700',
    flexShrink: 1,
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 4,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.cobalt,
    textTransform: 'uppercase',
  },
  itemLabel: {
    fontSize: 15,
    color: Colors.text,
  },
  itemValue: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.text,
  },
  totalValue: {
    fontSize: 19,
    fontWeight: '800',
    color: Colors.primary,
  },
  kitchenBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.warningBg,
    borderRadius: Sizing.radiusSm,
    padding: 10,
    marginTop: 4,
  },
  kitchenText: {
    fontSize: 15,
    color: Colors.warning,
  },
  actions: {
    gap: 12,
  },
});
