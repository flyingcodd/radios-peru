import { ExternalLink } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  colors,
  env,
  radius,
  spacing,
  typography,
} from '../../../../shared/config';
import { ScreenHeader } from '../../../../shared/ui';
import { openPackagePage } from '../externalLinks';

type Props = { onBack: () => void };

const LIBRARIES = Object.entries(env.appDependencies)
  .map(([name, version]) => ({ name, version: version.replace(/^[\^~]/, '') }))
  .sort((a, b) => a.name.localeCompare(b.name));

// No tiene pantalla en Figma: usa el mismo estilo que Acerca de.
export function LicensesScreen({ onBack }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom + spacing['2xl'],
        },
      ]}
    >
      <ScreenHeader title="Licencias de código abierto" onBack={onBack} />
      <Text style={[styles.intro, styles.padded]}>
        Radio Perú usa estas librerías de código abierto. Toca una para ver su
        licencia y su código.
      </Text>
      <View style={[styles.card, styles.padded]}>
        {LIBRARIES.map(({ name, version }, i) => (
          <Pressable
            key={name}
            accessibilityRole="link"
            accessibilityLabel={`${name}, versión ${version}`}
            onPress={() => {
              openPackagePage(name).catch(() => {});
            }}
            style={({ pressed }) => [
              styles.row,
              i > 0 && styles.divider,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.info}>
              <Text style={styles.name} numberOfLines={1}>
                {name}
              </Text>
              <Text style={styles.version}>{version}</Text>
            </View>
            <ExternalLink color={colors.icon.secondary} size={18} />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg.app },
  content: { gap: spacing.xl },
  padded: { marginHorizontal: spacing.lg },
  intro: { ...typography.bodyMedium, color: colors.text.secondary },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    backgroundColor: colors.bg.surface,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  divider: { borderTopWidth: 1, borderTopColor: colors.border.subtle },
  pressed: { backgroundColor: colors.bg.surfacePressed },
  info: { flex: 1, gap: spacing['2xs'] },
  name: { ...typography.bodyMediumSemibold, color: colors.text.primary },
  version: { ...typography.captionRegular, color: colors.text.secondary },
});
