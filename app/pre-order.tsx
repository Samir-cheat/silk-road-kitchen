import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useBooking } from '../src/context/BookingContext';
import {
  calculateKitchenStartTime,
  calculateOrderItemSubtotal,
  calculatePreOrderTotal,
} from '../src/services/bookingService';
import { formatUZS } from '../src/utils/format';
import { BigButton } from '../src/components/BigButton';
import { Colors, Sizing } from '../src/constants/theme';

export default function PreOrderScreen() {
  const {
    draft,
    preOrderItems,
    updateDishQuantity,
    confirmCurrentBooking,
  } = useBooking();
  const [errorMsg, setErrorMsg] = useState('');

  const total = calculatePreOrderTotal(preOrderItems);
  const kitchenStartTime = calculateKitchenStartTime(draft.time, preOrderItems);

  function handleConfirm() {
    const created = confirmCurrentBooking();
    if (!created) {
      setErrorMsg(
        'That table slot is no longer available. Please go back and pick another time.'
      );
      return;
    }
    router.replace('/booking-confirmed');
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Booking summary banner */}
      <View style={styles.slotBanner}>
        <Ionicons name="calendar" size={24} color={Colors.cobalt} />
        <View style={{ flex: 1 }}>
          <Text style={styles.slotTitle}>
            {draft.dateLabel} · {draft.time} · {draft.guests} guests
          </Text>
          <Text style={styles.slotSub}>
            {draft.tableNumber
              ? `Table ${draft.tableNumber} reserved for you`
              : 'Tap "Book a table" to check table availability'}
          </Text>
        </View>
        <Pressable onPress={() => router.push('/book-table')}>
          <Text style={styles.changeLink}>Edit</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Your Pre-order</Text>

      {preOrderItems.length === 0 ? (
        <View style={styles.emptyBox}>
          <Ionicons name="restaurant-outline" size={38} color={Colors.textMuted} />
          <Text style={styles.emptyTitle}>No dishes added yet</Text>
          <Text style={styles.emptySub}>
            Add main dishes like Wedding Plov now so Malika’s kitchen starts
            cooking before you arrive.
          </Text>
        </View>
      ) : (
        preOrderItems.map((item) => (
          <View key={item.menuItem.id} style={styles.itemCard}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.menuItem.name}</Text>
              <Text style={styles.itemMeta}>
                {formatUZS(item.menuItem.price)} · {item.menuItem.prepTimeMinutes} min prep
              </Text>
              <Text style={styles.itemSubtotal}>
                Subtotal: {formatUZS(calculateOrderItemSubtotal(item))}
              </Text>
            </View>

            <View style={styles.stepper}>
              <Pressable
                onPress={() =>
                  updateDishQuantity(item.menuItem.id, item.quantity - 1)
                }
                style={styles.stepBtn}
              >
                <Text style={styles.stepSymbol}>−</Text>
              </Pressable>
              <Text style={styles.qty}>{item.quantity}</Text>
              <Pressable
                onPress={() =>
                  updateDishQuantity(item.menuItem.id, item.quantity + 1)
                }
                style={styles.stepBtn}
              >
                <Text style={styles.stepSymbol}>+</Text>
              </Pressable>
            </View>
          </View>
        ))
      )}

      <BigButton
        title="+ Add another dish"
        variant="outline"
        onPress={() => router.push('/(tabs)/menu')}
      />

      {/* Totals & Kitchen Start Time */}
      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatUZS(total)}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryRow}>
          <Text style={styles.kitchenLabel}>Kitchen starts cooking at</Text>
          <Text style={styles.kitchenTime}>{kitchenStartTime ?? '—'}</Text>
        </View>
        <Text style={styles.ruleNote}>
          Head chef Malika requires pre-orders at least 2 hours before your
          booking time.
        </Text>
      </View>

      {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

      <BigButton
        title="Confirm booking"
        variant="primary"
        onPress={handleConfirm}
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
    paddingBottom: 36,
    gap: 14,
  },
  slotBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.cobaltSoft,
    borderRadius: Sizing.radiusMd,
    padding: 14,
    borderWidth: 1,
    borderColor: '#C2D5E8',
  },
  slotTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.cobalt,
  },
  slotSub: {
    fontSize: 14,
    color: '#2B4C6A',
    marginTop: 2,
  },
  changeLink: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primary,
    paddingHorizontal: 6,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 4,
  },
  emptyBox: {
    backgroundColor: Colors.surface,
    borderRadius: Sizing.radiusMd,
    padding: 24,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
  },
  emptySub: {
    fontSize: 15,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 21,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    borderRadius: Sizing.radiusMd,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 10,
  },
  itemInfo: {
    flex: 1,
    gap: 3,
  },
  itemName: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
  },
  itemMeta: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  itemSubtotal: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primary,
    marginTop: 2,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  stepBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.surfaceAlt,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepSymbol: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
  },
  qty: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.text,
    minWidth: 22,
    textAlign: 'center',
  },
  summaryCard: {
    backgroundColor: Colors.surface,
    borderRadius: Sizing.radiusMd,
    padding: 16,
    borderWidth: 1.5,
    borderColor: Colors.border,
    gap: 10,
    marginTop: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 19,
    fontWeight: '800',
    color: Colors.text,
  },
  totalValue: {
    fontSize: 21,
    fontWeight: '800',
    color: Colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
  },
  kitchenLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
  },
  kitchenTime: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.cobalt,
  },
  ruleNote: {
    fontSize: 13,
    color: Colors.textMuted,
    lineHeight: 18,
  },
  errorText: {
    color: Colors.danger,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
});
