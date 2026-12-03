import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, typography } from '../../config';

type Props = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
};

// Título de sección con una acción opcional a la derecha ("Ver todo").
export function SectionHeader({ title, actionLabel, onAction }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {actionLabel && onAction && (
        <Pressable accessibilityRole="button" onPress={onAction}>
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { ...typography.h2, color: colors.text.primary },
  action: { ...typography.bodyMediumSemibold, color: colors.text.brand },
});
