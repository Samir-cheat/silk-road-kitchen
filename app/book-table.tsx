import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useBooking } from '../src/context/BookingContext';
import { TIME_SLOTS, UPCOMING_DATES } from '../src/utils/format';
import { AvailabilityResult } from '../src/types/models';
import { BigButton } from '../src/components/BigButton';
import { Colors, Sizing } from '../src/constants/theme';

export default function BookTableScreen() {
  const { draft, updateDraft, checkAvailability } = useBooking();
  const [availability, setAvailability] = useState<AvailabilityResult | null>(
    null
  );
  const [errorMsg, setErrorMsg] = useState('');

  function handleSelectDate(value: string, label: string) {
    updateDraft({ date: value, dateLabel: label, tableNumber: null });
    setAvailability(null);
  }

  function handleSelectTime(time: string) {
    updateDraft({ time, tableNumber: null });
    setAvailability(null);
  }

  function handleGuests(delta: number) {
    const next = Math.max(1, Math.min(8, draft.guests + delta));
    updateDraft({ guests: next, tableNumber: null });
    setAvailability(null);
  }

  function handleCheckAvailability(overrideTime?: string) {
    const timeToCheck = overrideTime ?? draft.time;
    const res = checkAvailability(draft.date, timeToCheck, draft.guests);
    setAvailability(res);
    setErrorMsg('');
    if (res.available && res.table) {
      updateDraft({ time: timeToCheck, tableNumber: res.table.number });
    } else {
      updateDraft({ time: timeToCheck, tableNumber: null });
    }
  }

  function handleContinue() {
    const res = checkAvailability(draft.date, draft.time, draft.guests);
    if (!res.available || !res.table) {
      setAvailability(res);
      setErrorMsg('Please choose an available time slot first.');
      return;
    }
    updateDraft({ tableNumber: res.table.number });
    router.push('/pre-order');
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Date */}
      <View style={styles.section}>
        <Text style={styles.label}>1. Choose a date</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.dateRow}
        >
          {UPCOMING_DATES.map((d) => {
            const active = draft.date === d.value;
            return (
              <Pressable
                key={d.value}
                onPress={() => handleSelectDate(d.value, d.label)}
                style={[styles.dateCard, active && styles.dateCardActive]}
              >
                <Text style={[styles.dateDay, active && styles.textWhite]}>
                  {d.shortDay}
                </Text>
                <Text style={[styles.dateNum, active && styles.textWhite]}>
                  {d.dayNum}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Time */}
      <View style={styles.section}>
        <Text style={styles.label}>2. Choose a time</Text>
        <View style={styles.timeGrid}>
          {TIME_SLOTS.map((slot) => {
            const active = draft.time === slot;
            return (
              <Pressable
                key={slot}
                onPress={() => handleSelectTime(slot)}
                style={[styles.timeBtn, active && styles.timeBtnActive]}
              >
                <Text style={[styles.timeText, active && styles.textWhite]}>
                  {slot}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={styles.hint}>
          Tip: Try Saturday 20:00 for 4 guests to see alternative time suggestions.
        </Text>
      </View>

      {/* Guests */}
      <View style={styles.guestsCard}>
        <View>
          <Text style={styles.label}>3. Guests</Text>
          <Text style={styles.hint}>Tables seat up to 8 people</Text>
        </View>
        <View style={styles.stepper}>
          <Pressable
            onPress={() => handleGuests(-1)}
            style={styles.stepBtn}
            accessibilityLabel="Decrease guests"
          >
            <Text style={styles.stepSymbol}>−</Text>
          </Pressable>
          <Text style={styles.guestCount}>{draft.guests}</Text>
          <Pressable
            onPress={() => handleGuests(1)}
            style={styles.stepBtn}
            accessibilityLabel="Increase guests"
          >
            <Text style={styles.stepSymbol}>+</Text>
          </Pressable>
        </View>
      </View>

      {/* Availability button + result */}
      <BigButton
        title="Check table availability"
        variant="secondary"
        onPress={() => handleCheckAvailability()}
      />

      {availability ? (
        availability.available && availability.table ? (
          <View style={styles.availBox}>
            <Ionicons name="checkmark-circle" size={26} color={Colors.success} />
            <View style={{ flex: 1 }}>
              <Text style={styles.availTitle}>
                Table {availability.table.number} ({availability.table.seats} seats)
                is free!
              </Text>
              <Text style={styles.availSub}>
                {draft.dateLabel} at {draft.time} for {draft.guests} guests
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.unavailBox}>
            <View style={styles.unavailHeader}>
              <Ionicons name="alert-circle" size={26} color={Colors.danger} />
              <Text style={styles.unavailTitle}>
                No table free at {draft.time} for {draft.guests} guests
              </Text>
            </View>
            <Text style={styles.unavailSub}>
              Please pick one of these available times on {draft.dateLabel}:
            </Text>
            <View style={styles.altRow}>
              {availability.suggestedTimes.map((t) => (
                <Pressable
                  key={t}
                  onPress={() => handleCheckAvailability(t)}
                  style={styles.altChip}
                >
                  <Text style={styles.altChipText}>{t}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )
      ) : null}

      {/* Guest Details */}
      <View style={styles.section}>
        <Text style={styles.label}>4. Your details</Text>
        <TextInput
          style={styles.input}
          placeholder="Your name (e.g. Karim Alimov)"
          placeholderTextColor="#8B7F74"
          value={draft.customerName}
          onChangeText={(text) => updateDraft({ customerName: text })}
        />
        <TextInput
          style={styles.input}
          placeholder="Phone number (e.g. +998 90 123 45 67)"
          placeholderTextColor="#8B7F74"
          keyboardType="phone-pad"
          value={draft.customerPhone}
          onChangeText={(text) => updateDraft({ customerPhone: text })}
        />
      </View>

      {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

      <BigButton
        title="Continue to Pre-order →"
        variant="primary"
        onPress={handleContinue}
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
    gap: 16,
  },
  section: {
    gap: 10,
  },
  label: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  hint: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  dateRow: {
    gap: 10,
    paddingVertical: 2,
  },
  dateCard: {
    width: 72,
    height: 76,
    borderRadius: Sizing.radiusMd,
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  dateCardActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  dateDay: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  dateNum: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  timeBtn: {
    width: '31%',
    minHeight: 50,
    borderRadius: Sizing.radiusSm,
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  timeText: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
  },
  textWhite: {
    color: '#FFFFFF',
  },
  guestsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    borderRadius: Sizing.radiusMd,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  stepBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.surfaceAlt,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepSymbol: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  guestCount: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
    minWidth: 26,
    textAlign: 'center',
  },
  availBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.successBg,
    borderRadius: Sizing.radiusMd,
    padding: 14,
    borderWidth: 1.5,
    borderColor: '#9CD1B2',
  },
  availTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.success,
  },
  availSub: {
    fontSize: 14,
    color: '#1F5134',
    marginTop: 2,
  },
  unavailBox: {
    backgroundColor: Colors.dangerBg,
    borderRadius: Sizing.radiusMd,
    padding: 14,
    borderWidth: 1.5,
    borderColor: '#F3B4AE',
    gap: 8,
  },
  unavailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  unavailTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: Colors.danger,
  },
  unavailSub: {
    fontSize: 14,
    color: '#7A2018',
  },
  altRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 2,
  },
  altChip: {
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.cobalt,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Sizing.radiusSm,
  },
  altChipText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.cobalt,
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: Sizing.radiusSm,
    borderWidth: 1.5,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.text,
  },
  errorText: {
    color: Colors.danger,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
});
