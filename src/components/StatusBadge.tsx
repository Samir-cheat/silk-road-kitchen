import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BookingStatus } from '../types/models';
import { Colors } from '../constants/theme';

export function StatusBadge({ status }: { status: BookingStatus }) {
  const config =
    status === 'confirmed'
      ? { label: 'Confirmed', bg: Colors.successBg, color: Colors.success }
      : status === 'cancelled'
      ? { label: 'Cancelled', bg: Colors.dangerBg, color: Colors.danger }
      : { label: 'Requested', bg: Colors.warningBg, color: Colors.warning };

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <Text style={[styles.text, { color: config.color }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  text: {
    fontSize: 13,
    fontWeight: '700',
  },
});
