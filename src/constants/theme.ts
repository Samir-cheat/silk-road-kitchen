export const Colors = {
  primary: '#A8422D',       // Warm Tashkent terracotta
  primaryDark: '#832F1E',
  primarySoft: '#F6E8E4',
  cobalt: '#1F4E79',        // Rishtan ceramic blue
  cobaltSoft: '#E7EFF6',
  saffron: '#C87D16',
  background: '#FBF7F0',    // Warm cream parchment
  surface: '#FFFFFF',
  surfaceAlt: '#F2ECE1',
  text: '#1F1A17',          // High-contrast dark ink
  textMuted: '#5F554D',
  border: '#DFD4C4',
  success: '#1E6F43',
  successBg: '#E7F4EC',
  warning: '#9A5A00',
  warningBg: '#FFF3DB',
  danger: '#B42318',
  dangerBg: '#FEECEB',
} as const;

export const Sizing = {
  minButtonHeight: 56,      // Required for Aziza's parents (accessible touch target)
  buttonFontSize: 18,
  bodyFontSize: 16,
  radiusSm: 10,
  radiusMd: 14,
  radiusLg: 18,
  pagePadding: 16,
} as const;
