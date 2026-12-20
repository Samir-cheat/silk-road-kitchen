import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MENU_ITEMS } from '../../src/data/menuItems';
import { useBooking } from '../../src/context/BookingContext';
import { BigButton } from '../../src/components/BigButton';
import { formatUZS } from '../../src/utils/format';
import { Colors, Sizing } from '../../src/constants/theme';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addDishToPreOrder } = useBooking();
  const [quantity, setQuantity] = useState(1);

  const dish = MENU_ITEMS.find((item) => item.id === id);

  if (!dish) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Dish not found.</Text>
        <BigButton title="Back to Menu" onPress={() => router.back()} />
      </View>
    );
  }

  const subtotal = dish.price * quantity;

  function handleAdd() {
    if (!dish) return;
    addDishToPreOrder(dish, quantity);
    router.back();
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Image source={dish.image} style={styles.photo} resizeMode="cover" />

      <View style={styles.body}>
        <View style={styles.categoryPill}>
          <Text style={styles.categoryText}>{dish.category}</Text>
        </View>

        <Text style={styles.title}>{dish.name}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatUZS(dish.price)}</Text>
          <View style={styles.prepBadge}>
            <Ionicons name="time-outline" size={16} color={Colors.cobalt} />
            <Text style={styles.prepText}>
              Prep time: {dish.prepTimeMinutes} min
            </Text>
          </View>
        </View>

        <Text style={styles.description}>{dish.description}</Text>

        <View style={styles.qtyCard}>
          <Text style={styles.qtyLabel}>Quantity</Text>
          <View style={styles.stepper}>
            <Pressable
              onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              style={styles.stepBtn}
              accessibilityLabel="Decrease quantity"
            >
              <Text style={styles.stepSymbol}>−</Text>
            </Pressable>
            <Text style={styles.qtyValue}>{quantity}</Text>
            <Pressable
              onPress={() => setQuantity((q) => Math.min(20, q + 1))}
              style={styles.stepBtn}
              accessibilityLabel="Increase quantity"
            >
              <Text style={styles.stepSymbol}>+</Text>
            </Pressable>
          </View>
        </View>

        <BigButton
          title={`Add to pre-order · ${formatUZS(subtotal)}`}
          onPress={handleAdd}
          variant="primary"
        />
        <BigButton
          title="Go to Pre-order summary"
          onPress={() => {
            addDishToPreOrder(dish, quantity);
            router.push('/pre-order');
          }}
          variant="outline"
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
    paddingBottom: 36,
  },
  photo: {
    width: '100%',
    height: 290,
    backgroundColor: Colors.surfaceAlt,
  },
  body: {
    padding: Sizing.pagePadding,
    gap: 14,
  },
  categoryPill: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.cobaltSoft,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.cobalt,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.text,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  price: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.primary,
  },
  prepBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  prepText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.cobalt,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: Colors.textMuted,
  },
  qtyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    padding: 14,
    borderRadius: Sizing.radiusMd,
    borderWidth: 1,
    borderColor: Colors.border,
    marginVertical: 4,
  },
  qtyLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  stepBtn: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: Colors.surfaceAlt,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepSymbol: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.text,
    lineHeight: 28,
  },
  qtyValue: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
    minWidth: 28,
    textAlign: 'center',
  },
  notFound: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    gap: 16,
  },
  notFoundText: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
});
