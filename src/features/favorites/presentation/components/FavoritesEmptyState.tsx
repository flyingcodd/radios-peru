import { Heart } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../../../shared/config';
import { Button } from '../../../../shared/ui';

type Props = {
  onExplore: () => void;
};

// Figma: 10 · Favoritos vacío.
export function FavoritesEmptyState({ onExplore }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.illustration}>
        <Heart color={colors.icon.brand} size={48} strokeWidth={1.5} />
      </View>
      <Text style={styles.title}>Aún no tienes favoritas</Text>
      <Text style={styles.body}>
        Toca el corazón en cualquier emisora para guardarla aquí y escucharla
        más rápido.
      </Text>
      <Button title="Explorar emisoras" size="large" onPress={onExplore} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing.lg,
    paddingTop: 140,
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
