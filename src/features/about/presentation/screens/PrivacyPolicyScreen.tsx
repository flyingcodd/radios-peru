import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, typography } from '../../../../shared/config';
import { ScreenHeader } from '../../../../shared/ui';
import {
  PRIVACY_POLICY_INTRO,
  PRIVACY_POLICY_SECTIONS,
  PRIVACY_POLICY_UPDATED_AT,
} from '../../domain/privacyPolicy';

type Props = { onBack: () => void };

// Figma: 19 · Política de privacidad.
export function PrivacyPolicyScreen({ onBack }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top, paddingBottom: insets.bottom + 64 },
      ]}
    >
      <ScreenHeader title="Política de privacidad" onBack={onBack} />

      <View style={styles.section}>
        <Text style={styles.title} accessibilityRole="header">
          Política de privacidad
        </Text>
        <Text style={styles.updated}>
          Última actualización: {PRIVACY_POLICY_UPDATED_AT}
        </Text>
        <Text style={styles.intro}>{PRIVACY_POLICY_INTRO}</Text>
      </View>

      {PRIVACY_POLICY_SECTIONS.map(section => (
        <View key={section.title} style={styles.section}>
          <Text style={styles.heading} accessibilityRole="header">
            {section.title}
          </Text>
          <View>
            {section.paragraphs.map(paragraph => (
              <Text key={paragraph} style={styles.paragraph}>
                {/* Figma usa dos espacios después de la viñeta. */}
                {paragraph.startsWith('• ')
                  ? `•  ${paragraph.slice(2)}`
                  : paragraph}
              </Text>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg.app },
  content: { gap: spacing['2xl'] },
  section: { gap: spacing.sm, paddingHorizontal: spacing.lg },
  title: { ...typography.h1, color: colors.text.primary },
  updated: { ...typography.captionSemibold, color: colors.text.tertiary },
  intro: { ...typography.bodyLarge, color: colors.text.secondary },
  heading: { ...typography.h3, color: colors.text.primary },
  paragraph: { ...typography.bodyMedium, color: colors.text.secondary },
});
