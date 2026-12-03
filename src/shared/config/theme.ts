// Tokens del design system "Radio Perú" (Figma → página Foundations).
// Los nombres siguen los de Figma: color/bg/surface -> colors.bg.surface.
// Si cambias un valor aquí, cámbialo también en Figma (y al revés).
import type { TextStyle } from 'react-native';

export const colors = {
  bg: {
    app: '#0B0C10',
    surface: '#181B23',
    surfaceRaised: '#1F232D',
    surfacePressed: '#2B303C',
    brandSubtle: '#3A1017',
    goldSubtle: '#3A2C0E',
    successSubtle: '#0F3626',
  },
  scrim: '#000000',
  text: {
    primary: '#F7F8FA',
    secondary: '#959CAD',
    tertiary: '#868DA0',
    onBrand: '#FFFFFF',
    brand: '#F25469',
    accent: '#F4B63F',
    success: '#3DD68C',
  },
  brand: {
    primary: '#DE2E47',
    primaryPressed: '#B8203A',
    primaryLight: '#F25469',
  },
  accent: {
    gold: '#F4B63F',
  },
  state: {
    success: '#3DD68C',
    live: '#F25469',
  },
  border: {
    default: '#2B303C',
    subtle: '#1F232D',
    focus: '#F25469',
  },
  icon: {
    primary: '#F7F8FA',
    secondary: '#959CAD',
    tertiary: '#868DA0',
    brand: '#F25469',
    onBrand: '#FFFFFF',
  },
} as const;

export const spacing = {
  '2xs': 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
} as const;

export const radius = {
  none: 0,
  xs: 6,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  full: 999,
} as const;

// Un archivo por peso (assets/fonts). En Android fontWeight no elige el peso
// de una fuente propia: el peso va en fontFamily, por eso no se usa fontWeight.
export const fontFamily = {
  regular: 'PlusJakartaSans-Regular',
  medium: 'PlusJakartaSans-Medium',
  semiBold: 'PlusJakartaSans-SemiBold',
  bold: 'PlusJakartaSans-Bold',
  extraBold: 'PlusJakartaSans-ExtraBold',
} as const;

const textStyle = (
  family: keyof typeof fontFamily,
  fontSize: number,
  lineHeight: number,
  letterSpacing = 0,
): TextStyle => ({
  fontFamily: fontFamily[family],
  fontSize,
  lineHeight,
  letterSpacing,
});

export const typography = {
  displayLarge: textStyle('extraBold', 34, 42, -1),
  h1: textStyle('bold', 28, 36, -0.5),
  h2: textStyle('bold', 22, 28, -0.25),
  h3: textStyle('semiBold', 18, 24),
  bodyLarge: textStyle('regular', 16, 24),
  bodyLargeMedium: textStyle('medium', 16, 24),
  bodyMedium: textStyle('regular', 14, 20),
  bodyMediumSemibold: textStyle('semiBold', 14, 20),
  captionRegular: textStyle('medium', 12, 16),
  captionSemibold: textStyle('semiBold', 12, 16),
  // Figma: +8 % de tracking. En RN letterSpacing va en puntos: 11 * 0.08.
  overline: { ...textStyle('bold', 11, 16, 0.88), textTransform: 'uppercase' },
  buttonLarge: textStyle('semiBold', 16, 20),
  buttonMedium: textStyle('semiBold', 14, 20),
  tabLabel: textStyle('semiBold', 11, 14),
} as const satisfies Record<string, TextStyle>;

// Efectos de Figma como boxShadow (RN >= 0.76, nueva arquitectura).
export const shadows = {
  card: { boxShadow: '0px 4px 16px 0px rgba(0, 0, 0, 0.35)' },
  player: { boxShadow: '0px -8px 24px 0px rgba(0, 0, 0, 0.55)' },
  glowBrand: { boxShadow: '0px 8px 28px 0px rgba(222, 46, 71, 0.45)' },
  sheet: { boxShadow: '0px -12px 40px 0px rgba(0, 0, 0, 0.6)' },
} as const;
