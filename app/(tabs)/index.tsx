import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BigButton } from '../../src/components/BigButton';
import { Colors, Sizing } from '../../src/constants/theme';

export default function HomeScreen() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.heroCard}>
        <Image
          source={require('../../assets/images/hero-restaurant.jpg')}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <View style={styles.heroOverlay}>
          <Text style={styles.badge}>Tashkent • Family Restaurant</Text>
          <Text style={styles.heroTitle}>Silk Road Kitchen</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Ionicons name="time-outline" size={24} color={Colors.primary} />
          <View style={styles.infoTextWrap}>
            <Text style={styles.infoLabel}>Opening hours</Text>
            <Text style={styles.infoValue}>Open daily 11:00 – 23:00</Text>
          </View>
        </View>
        <View style={styles.divider} />
        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={24} color={Colors.cobalt} />
          <View style={styles.infoTextWrap}>
            <Text style={styles.infoLabel}>Address</Text>
            <Text style={styles.infoValue}>Amir Temur Ave 42, Tashkent</Text>
          </View>
        </View>
      </View>

      <View style={styles.tipBanner}>
        <Ionicons name="flame-outline" size={26} color={Colors.saffron} />
        <View style={styles.tipTextWrap}>
          <Text style={styles.tipTitle}>Pre-order 2+ hours before arrival</Text>
          <Text style={styles.tipBody}>
            Skip the 40-minute wait for Wedding Plov — our kitchen starts cooking
            so your dishes arrive hot when you sit down.
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <BigButton
          title="Book a table"
          onPress={() => router.push('/book-table')}
          variant="primary"
        />
        <BigButton
          title="View menu"
          onPress={() => router.push('/(tabs)/menu')}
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
    padding: Sizing.pagePadding,
    paddingBottom: 32,
    gap: 16,
  },
  heroCard: {
    borderRadius: Sizing.radiusLg,
    overflow: 'hidden',
    backgroundColor: '#2A1D16',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  heroImage: {
    width: '100%',
    height: 230,
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 18,
    backgroundColor: 'rgba(24, 15, 10, 0.56)',
  },
  badge: {
    color: '#FFE0B2',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
  },
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: Sizing.radiusMd,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoTextWrap: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 13,
    color: Colors.textMuted,
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 17,
    color: Colors.text,
    fontWeight: '700',
    marginTop: 1,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
  },
  tipBanner: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: Colors.warningBg,
    borderRadius: Sizing.radiusMd,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0D59C',
    alignItems: 'flex-start',
  },
  tipTextWrap: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.warning,
    marginBottom: 4,
  },
  tipBody: {
    fontSize: 15,
    lineHeight: 21,
    color: '#5B3A08',
  },
  actions: {
    gap: 12,
    marginTop: 4,
  },
});
