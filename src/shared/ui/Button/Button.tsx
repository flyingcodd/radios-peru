import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, spacing, typography } from '../../config';

type Variant = 'primary' | 'secondary';

type Props = {
  title: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
};

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && pressedStyles[variant],
        disabled && styles.disabled,
      ]}
    >
      <Text style={styles.label}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing['2xl'],
    borderRadius: radius.full,
    alignItems: 'center',
  },
  primary: { backgroundColor: colors.brand.primary },
  secondary: { backgroundColor: colors.bg.surfaceRaised },
  disabled: { opacity: 0.5 },
  label: { ...typography.buttonMedium, color: colors.text.onBrand },
});

const pressedStyles = StyleSheet.create({
  primary: { backgroundColor: colors.brand.primaryPressed },
  secondary: { backgroundColor: colors.bg.surfacePressed },
});
