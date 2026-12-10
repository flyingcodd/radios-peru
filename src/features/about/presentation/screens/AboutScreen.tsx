import {
  // FileText,
  Heart,
  Mail,
  Radio,
  Shield,
  Star,
} from 'lucide-react-native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  colors,
  env,
  radius,
  shadows,
  spacing,
  typography,
} from '../../../../shared/config';
import {
  Glow,
  ScreenHeader,
  SettingsGroup,
  SettingsRow,
} from '../../../../shared/ui';
import {
  canRateApp,
  openFeedbackEmail,
  openStoreForRating,
} from '../externalLinks';

type Props = {
  onBack: () => void;
  onOpenSupport: () => void;
  onOpenPrivacy: () => void;
  onOpenLicenses: () => void;
};

// Figma: 18 · Acerca de.
export function AboutScreen({
  onBack,
  onOpenSupport,
  onOpenPrivacy,
  // onOpenLicenses,
}: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.screen}>
      <Glow top={insets.top + 120} />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top,
            paddingBottom: insets.bottom + spacing['2xl'],
          },
        ]}
      >
        <ScreenHeader title="Acerca de" onBack={onBack} />

        <View style={styles.hero}>
          <View style={styles.logo}>
            <Radio color={colors.icon.onBrand} size={48} />
          </View>
          <Text style={styles.appName}>Radio Perú</Text>
          <Text style={styles.version}>Versión {env.appVersion}</Text>
          <Text style={styles.description}>
            Escucha las radios del Perú en vivo, donde estés. Sin cuentas ni
            registros, y con tus emisoras favoritas siempre a la mano.
          </Text>
        </View>

        <View style={styles.padded}>
          <SettingsGroup tone="brand">
            <SettingsRow
              icon={Heart}
              iconColor={colors.icon.brand}
              iconFilled
              title="Apoya el proyecto"
              subtitle="Invítame un cafecito con Yape"
              onPress={onOpenSupport}
            />
          </SettingsGroup>
        </View>

        <View style={styles.padded}>
          <SettingsGroup>
            <SettingsRow
              icon={Shield}
              title="Política de privacidad"
              subtitle="Cómo cuidamos tu información"
              onPress={onOpenPrivacy}
            />
            {/* <SettingsRow
              icon={FileText}
              title="Licencias de código abierto"
              subtitle="Librerías que hacen posible la app"
              onPress={onOpenLicenses}
            /> */}
            {canRateApp && (
              <SettingsRow
                icon={Star}
                title="Calificar la app"
                subtitle="Cuéntanos qué te parece en la tienda"
                onPress={() => {
                  openStoreForRating().catch(() => {});
                }}
              />
            )}
            <SettingsRow
              icon={Mail}
              title="Enviar comentarios"
              subtitle="Reporta un error o sugiere una radio"
              onPress={() => {
                openFeedbackEmail().catch(() => {});
              }}
            />
          </SettingsGroup>
        </View>

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            Radio Perú no produce ni aloja las transmisiones. Las emisoras
            provienen del directorio comunitario Radio Browser y pertenecen a
            sus respectivos titulares.
          </Text>
          <Text style={styles.copyright}>
            © {new Date().getFullYear()} Radio Perú
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg.app, overflow: 'hidden' },
  content: { gap: spacing.xl },
  padded: { paddingHorizontal: spacing.lg },
  hero: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing['3xl'],
  },
  logo: {
    width: 88,
    height: 88,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: 'linear-gradient(135deg, #F25469 0%, #B8203A 71%)',
    ...shadows.glowBrand,
  },
  appName: {
    ...typography.h1,
    color: colors.text.primary,
    textAlign: 'center',
  },
  version: { ...typography.captionSemibold, color: colors.text.tertiary },
  description: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  notice: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing['3xl'],
  },
  noticeText: {
    ...typography.captionRegular,
    color: colors.text.tertiary,
    textAlign: 'center',
  },
  copyright: { ...typography.captionSemibold, color: colors.text.tertiary },
});
