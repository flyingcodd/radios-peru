import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, FadeOut } from 'react-native-reanimated';
import { colors, spacing, typography } from '../../shared/config';
import { Glow, LogoMark } from '../../shared/ui';

/** Figma: el brillo está 92 px por encima del centro de la pantalla. */
const GLOW_OFFSET = 92;
/** Figma: "Cargando emisoras…" a 58 px del borde inferior. */
const CAPTION_BOTTOM = 58;

// Figma: 01 · Splash. Se muestra encima del navegador mientras Inicio carga
// debajo; al desmontarse se disuelve (250 ms, ease-out) como en el prototipo.
export function SplashScreen() {
  const { height } = useWindowDimensions();
  return (
    <Animated.View
      style={styles.screen}
      exiting={FadeOut.duration(250).easing(Easing.out(Easing.ease))}
    >
      <Glow top={height / 2 - GLOW_OFFSET} size={640} intensity="strong" />
      <LogoMark />
      <View style={styles.texts}>
        <Text style={styles.title}>Radio Perú</Text>
        <Text style={styles.subtitle}>Escucha el Perú, en vivo</Text>
      </View>
      <Text style={styles.caption}>Cargando emisoras…</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.bg.app,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xl,
    overflow: 'hidden',
  },
  texts: { alignItems: 'center', gap: 6 },
  title: { ...typography.displayLarge, color: colors.text.primary },
  subtitle: { ...typography.bodyLarge, color: colors.text.secondary },
  caption: {
    ...typography.captionRegular,
    color: colors.text.tertiary,
    position: 'absolute',
    bottom: CAPTION_BOTTOM,
  },
});
