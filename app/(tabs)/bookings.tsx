import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useBooking } from '../../src/context/BookingContext';
import { StatusBadge } from '../../src/components/StatusBadge';
import { BigButton } from '../../src/components/BigButton';
import { calculatePreOrderTotal } from '../../src/services/bookingService';
import { formatUZS } from '../../src/utils/format';
import { Colors, Sizing } from '../../src/constants/theme';

export default function BookingsScreen() {
  const { bookings, cancelBooking } = useBooking();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {bookings.length === 0 ? (
        <View style={styles.emptyCard}>
          <Ionicons name="calendar-outline" size={48} color={Colors.textMuted} />
          <Text style={styles.emptyTitle}>No bookings yet</Text>
          <Text style={styles.emptyText}>
            Reserve a table and pre-order your favorite dishes so they are ready
            when you arrive.
          </Text>
        </View>
      ) : (
        bookings.map((booking) => {
          const total = booking.preOrder
            ? calculatePreOrderTotal(booking.preOrder.items)
            : 0;
          const isCancelled = booking.status === 'cancelled';

          return (
            <View
              key={booking.id}
              style={[styles.card, isCancelled && styles.cardCancelled]}
            >
              <View style={styles.cardTop}>
                <View>
                  <Text style={styles.codeLabel}>Confirmation code</Text>
                  <Text style={styles.code}>{booking.confirmationCode}</Text>
                </View>
                <StatusBadge status={booking.status} />
              </View>

              <View style={styles.details}>
                <View style={styles.detailRow}>
                  <Ionicons
                    name="calendar-outline"
                    size={18}
                    color={Colors.textMuted}
                  />
                  <Text style={styles.detailText}>
                    {booking.dateLabel} at {booking.time}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons
                    name="people-outline"
                    size={18}
                    color={Colors.textMuted}
                  />
                  <Text style={styles.detailText}>
                    {booking.guests} guests · Table {booking.tableNumber}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons
                    name="person-outline"
                    size={18}
                    color={Colors.textMuted}
                  />
                  <Text style={styles.detailText}>
                    {booking.customer.name} ({booking.customer.phone})
                  </Text>
                </View>
              </View>

              {booking.preOrder && booking.preOrder.items.length > 0 ? (
                <View style={styles.preOrderBox}>
                  <Text style={styles.preOrderHeading}>Pre-order</Text>
                  {booking.preOrder.items.map((item) => (
                    <View key={item.menuItem.id} style={styles.itemRow}>
                      <Text style={styles.itemText}>
                        {item.quantity} × {item.menuItem.name}
                      </Text>
                      <Text style={styles.itemPrice}>
                        {formatUZS(item.quantity * item.menuItem.price)}
                      </Text>
                    </View>
                  ))}
                  <View style={styles.preOrderDivider} />
                  <View style={styles.itemRow}>
                    <Text style={styles.totalLabel}>Total</Text>
                    <Text style={styles.totalValue}>{formatUZS(total)}</Text>
                  </View>
                  {booking.kitchenStartTime ? (
                    <Text style={styles.kitchenNote}>
                      Kitchen starts cooking at {booking.kitchenStartTime}
                    </Text>
                  ) : null}
                </View>
              ) : (
                <Text style={styles.noPreOrder}>No dishes pre-ordered</Text>
              )}

              {!isCancelled ? (
                <BigButton
                  title="Cancel booking"
                  variant="danger"
                  onPress={() => cancelBooking(booking.id)}
                  style={styles.cancelBtn}
                />
              ) : null}
            </View>
          );
        })
      )}

      <BigButton
        title="+ Book another table"
        onPress={() => router.push('/book-table')}
        variant="primary"
      />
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
    paddingBottom: 32,
    gap: 16,
  },
  emptyCard: {
    backgroundColor: Colors.surface,
    borderRadius: Sizing.radiusMd,
    padding: 28,
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Sizing.radiusMd,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  cardCancelled: {
    opacity: 0.72,
    backgroundColor: '#F7F3EC',
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  codeLabel: {
    fontSize: 12,
    color: Colors.textMuted,
    fontWeight: '600',
  },
  code: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
  },
  details: {
    gap: 6,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 16,
    color: Colors.text,
  },
  preOrderBox: {
    backgroundColor: Colors.surfaceAlt,
    borderRadius: Sizing.radiusSm,
    padding: 12,
    gap: 6,
  },
  preOrderHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.cobalt,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemText: {
    fontSize: 15,
    color: Colors.text,
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
  },
  preOrderDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 4,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.text,
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primary,
  },
  kitchenNote: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.warning,
    marginTop: 2,
  },
  noPreOrder: {
    fontSize: 15,
    color: Colors.textMuted,
    fontStyle: 'italic',
  },
  cancelBtn: {
    minHeight: 48,
    paddingVertical: 10,
  },
});
