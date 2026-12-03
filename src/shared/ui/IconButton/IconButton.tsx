import type { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { colors } from '../../config';

type Props = {
  icon: ReactNode;
  onPress: () => void;
  accessibilityLabel: string;
  size?: number;
  variant?: 'surface' | 'primary';
};

// Botón circular con un ícono. El ícono llega como nodo para no atarse a una librería de íconos.
export function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  size = 48,
  variant = 'surface',
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        { width: size, height: size, borderRadius: size / 2 },
        pressed && pressedStyles[variant],
      ]}
    >
      {icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
  surface: { backgroundColor: colors.bg.surfaceRaised },
  primary: { backgroundColor: colors.brand.primary },
});

const pressedStyles = StyleSheet.create({
  surface: { backgroundColor: colors.bg.surfacePressed },
  primary: { backgroundColor: colors.brand.primaryPressed },
});
