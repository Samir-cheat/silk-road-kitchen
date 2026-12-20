import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MENU_CATEGORIES, MENU_ITEMS } from '../../src/data/menuItems';
import { MenuCategory } from '../../src/types/models';
import { useBooking } from '../../src/context/BookingContext';
import { calculatePreOrderTotal } from '../../src/services/bookingService';
import { formatUZS } from '../../src/utils/format';
import { Colors, Sizing } from '../../src/constants/theme';
import { BigButton } from '../../src/components/BigButton';

type Filter = 'All' | MenuCategory;

export default function MenuScreen() {
  const [selectedCategory, setSelectedCategory] = useState<Filter>('All');
  const { preOrderItems } = useBooking();

  const visibleCategories =
    selectedCategory === 'All' ? MENU_CATEGORIES : [selectedCategory];
  const totalCount = preOrderItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = calculatePreOrderTotal(preOrderItems);

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          totalCount > 0 && { paddingBottom: 110 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Category chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {(['All', ...MENU_CATEGORIES] as Filter[]).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <Pressable
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {cat}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Grouped dishes */}
        {visibleCategories.map((category) => {
          const items = MENU_ITEMS.filter((item) => item.category === category);
          if (items.length === 0) return null;
          return (
            <View key={category} style={styles.section}>
              <Text style={styles.sectionTitle}>{category}</Text>
              {items.map((dish) => {
                const inCart = preOrderItems.find(
                  (i) => i.menuItem.id === dish.id
                );
                return (
                  <Pressable
                    key={dish.id}
                    onPress={() => router.push(`/dish/${dish.id}`)}
                    style={({ pressed }) => [
                      styles.card,
                      pressed && styles.cardPressed,
                    ]}
                  >
                    <Image source={dish.image} style={styles.dishImage} />
                    <View style={styles.cardBody}>
                      <View style={styles.cardHeader}>
                        <Text style={styles.dishName}>{dish.name}</Text>
                        {inCart ? (
                          <View style={styles.qtyPill}>
                            <Text style={styles.qtyPillText}>
                              ×{inCart.quantity}
                            </Text>
                          </View>
                        ) : null}
                      </View>
                      <Text style={styles.dishPrice}>{formatUZS(dish.price)}</Text>
                      <View style={styles.metaRow}>
                        <Ionicons
                          name="time-outline"
                          size={15}
                          color={Colors.textMuted}
                        />
                        <Text style={styles.prepText}>
                          Prep: {dish.prepTimeMinutes} min
                        </Text>
                      </View>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={22}
                      color={Colors.textMuted}
                    />
                  </Pressable>
                );
              })}
            </View>
          );
        })}
      </ScrollView>

      {totalCount > 0 ? (
        <View style={styles.stickyBar}>
          <BigButton
            title={`View pre-order (${totalCount}) · ${formatUZS(totalPrice)}`}
            onPress={() => router.push('/pre-order')}
            variant="primary"
          />
        </View>
      ) : null}
    </View>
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
    gap: 18,
  },
  chipRow: {
    gap: 10,
    paddingVertical: 4,
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  chipActive: {
    backgroundColor: Colors.cobalt,
    borderColor: Colors.cobalt,
  },
  chipText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Sizing.radiusMd,
    padding: 12,
    gap: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardPressed: {
    backgroundColor: Colors.surfaceAlt,
  },
  dishImage: {
    width: 84,
    height: 84,
    borderRadius: 12,
    backgroundColor: Colors.surfaceAlt,
  },
  cardBody: {
    flex: 1,
    gap: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dishName: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
    flexShrink: 1,
  },
  qtyPill: {
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  qtyPillText: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: '800',
  },
  dishPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  prepText: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  stickyBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.surface,
    padding: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});
