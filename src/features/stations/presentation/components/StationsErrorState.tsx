import { WifiOff } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../../../shared/config';
import { Button } from '../../../../shared/ui';

type Props = {
  onRetry: () => void;
  /** Mientras se reintenta, el botón muestra un spinner. @default false */
  retrying?: boolean;
};

// Figma: 03 · Error al cargar emisoras.
export function StationsErrorState({ onRetry, retrying = false }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.illustration}>
        <WifiOff color={colors.icon.brand} size={48} strokeWidth={1.5} />
      </View>
      <Text style={styles.title}>No pudimos cargar las emisoras</Text>
      <Text style={styles.body}>
        Revisa tu conexión a internet e inténtalo de nuevo.
      </Text>
      <Button
        title="Reintentar"
        size="large"
        loading={retrying}
        onPress={onRetry}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing.lg,
    paddingTop: 120,
    paddingHorizontal: spacing['3xl'],
  },
  illustration: {
    width: 112,
    height: 112,
    borderRadius: radius.full,
    backgroundColor: colors.bg.brandSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.h2,
    color: colors.text.primary,
    textAlign: 'center',
  },
  body: {
    ...typography.bodyLarge,
    color: colors.text.secondary,
    textAlign: 'center',
  },
});
