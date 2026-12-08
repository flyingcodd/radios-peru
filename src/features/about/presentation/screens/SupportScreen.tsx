import { Heart } from 'lucide-react-native';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography } from '../../../../shared/config';
import { Glow, ScreenHeader } from '../../../../shared/ui';
import { YAPE_QR } from '../../domain/appInfo';

type Props = { onBack: () => void };

// Figma: 20 · Apoya el proyecto.
export function SupportScreen({ onBack }: Props) {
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
        <ScreenHeader title="Apoya el proyecto" onBack={onBack} />

        <View style={styles.hero}>
          <View style={styles.illustration}>
            <Heart
              color={colors.icon.brand}
              fill={colors.icon.brand}
              size={36}
            />
          </View>
          <Text style={styles.title}>Invítame un cafecito</Text>
          <Text style={styles.description}>
            Radio Perú es gratis y la mantiene una sola persona. Si te gusta, tu
            aporte ayuda a seguir mejorando la app y a cubrir sus gastos.
          </Text>
        </View>

        <View style={styles.padded}>
          <View style={styles.qrCard}>
            {YAPE_QR ? (
              <Image
                source={YAPE_QR}
                style={styles.qr}
                resizeMode="contain"
                accessibilityLabel="Código QR de Yape"
              />
            ) : (
              // Hasta que se agregue el QR real (ver domain/appInfo.ts).
              <View style={[styles.qr, styles.qrPlaceholder]}>
                <Text style={styles.placeholderText}>
                  Código QR de Yape próximamente
                </Text>
              </View>
            )}
            <Text style={styles.qrCaption}>
              Escanea el código desde la app de Yape
            </Text>
          </View>
        </View>

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            Las donaciones son voluntarias y no desbloquean funciones. El pago
            se hace en Yape: Radio Perú no procesa pagos ni guarda tus datos.
          </Text>
          <Text style={styles.thanks}>
            ¡Gracias por escuchar y apoyar la radio peruana!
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
    gap: 10,
    paddingHorizontal: spacing['3xl'],
  },
  illustration: {
    width: 80,
    height: 80,
    borderRadius: radius.full,
    backgroundColor: colors.bg.brandSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { ...typography.h1, color: colors.text.primary, textAlign: 'center' },
  description: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  qrCard: {
    alignItems: 'center',
    gap: spacing.md,
    paddingTop: spacing['2xl'],
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing['2xl'],
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    backgroundColor: colors.bg.surface,
  },
  qr: { width: 200, height: 200, borderRadius: radius.md },
  qrPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border.default,
    backgroundColor: colors.bg.surfaceRaised,
  },
  placeholderText: {
    ...typography.bodyMediumSemibold,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  qrCaption: {
    ...typography.bodyMediumSemibold,
    color: colors.text.primary,
    textAlign: 'center',
  },
  notice: { gap: 6, paddingHorizontal: spacing['3xl'] },
  noticeText: {
    ...typography.captionRegular,
    color: colors.text.tertiary,
    textAlign: 'center',
  },
  thanks: {
    ...typography.captionSemibold,
    color: colors.text.secondary,
    textAlign: 'center',
  },
});
