import { ChevronLeft } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../../config';
import { IconButton } from '../IconButton';

type Props = {
  title: string;
  onBack: () => void;
};

/**
 * Encabezado de pantallas secundarias: flecha atrás y título.
 *
 * @example
 * <ScreenHeader title="Acerca de" onBack={navigation.goBack} />
 */
export function ScreenHeader({ title, onBack }: Props) {
  return (
    <View style={styles.row}>
      <IconButton
        icon={ChevronLeft}
        variant="ghost"
        iconColor="secondary"
        accessibilityLabel="Volver"
        onPress={onBack}
      />
      <Text style={styles.title} numberOfLines={1} accessibilityRole="header">
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingLeft: spacing.sm,
    paddingRight: spacing.lg,
  },
  title: { ...typography.h3, flex: 1, color: colors.text.primary },
});
