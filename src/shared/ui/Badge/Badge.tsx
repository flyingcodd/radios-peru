import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../config';

type Props = {
  label: string;
  color?: string;
  withDot?: boolean;
};

// Etiqueta corta, por ejemplo "EN VIVO".
export function Badge({
  label,
  color = colors.state.live,
  withDot = false,
}: Props) {
  return (
    <View style={[styles.base, { borderColor: color }]}>
      {withDot && <View style={[styles.dot, { backgroundColor: color }]} />}
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    borderWidth: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
  label: typography.overline,
});
