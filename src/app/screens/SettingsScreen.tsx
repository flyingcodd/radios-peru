import {
  Info,
  Moon,
  Radio,
  Timer,
  Volume2,
  WifiOff,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useShallow } from 'zustand/react/shallow';
import { SleepTimerSheet, usePlayerStore } from '../../features/player';
import {
  AUDIO_QUALITY_SHORT_LABELS,
  AudioQualitySheet,
  useSettingsStore,
} from '../../features/settings';
import { colors, env, spacing, typography } from '../../shared/config';
import { SettingsGroup, SettingsRow, Toggle } from '../../shared/ui';
import type { RootStackParamList } from '../navigation/types';

type Sheet = 'timer' | 'quality' | null;

// Tab "Ajustes" (Figma: 17 · Ajustes, con las hojas 15 y 16).
// Vive en app/ porque combina settings y player (temporizador).
export function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [sheet, setSheet] = useState<Sheet>(null);
  const closeSheet = () => setSheet(null);

  const settings = useSettingsStore(
    useShallow(state => ({
      audioQuality: state.audioQuality,
      backgroundPlayback: state.backgroundPlayback,
      wifiOnly: state.wifiOnly,
      set: state.set,
    })),
  );
  const sleepTimer = usePlayerStore(state => state.sleepTimer);

  const toggleBackground = () =>
    settings.set('backgroundPlayback', !settings.backgroundPlayback);
  const toggleWifiOnly = () => settings.set('wifiOnly', !settings.wifiOnly);

  return (
    <>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing.lg },
        ]}
      >
        <Text style={styles.title}>Ajustes</Text>

        <SettingsGroup title="Reproducción">
          <SettingsRow
            icon={Timer}
            title="Temporizador"
            subtitle="Apagar la radio automáticamente"
            value={
              sleepTimer ? `Hasta ${formatTime(sleepTimer.endsAt)}` : undefined
            }
            onPress={() => setSheet('timer')}
          />
          <SettingsRow
            icon={Volume2}
            title="Calidad de audio"
            subtitle="Ahorra datos móviles"
            value={AUDIO_QUALITY_SHORT_LABELS[settings.audioQuality]}
            onPress={() => setSheet('quality')}
          />
          <SettingsRow
            icon={Radio}
            title="Segundo plano"
            subtitle="Seguir escuchando con pantalla apagada"
            onPress={toggleBackground}
            accessory={
              <Toggle
                value={settings.backgroundPlayback}
                onValueChange={toggleBackground}
                accessibilityLabel="Segundo plano"
              />
            }
          />
          <SettingsRow
            icon={WifiOff}
            title="Solo con Wi-Fi"
            subtitle="No usar datos móviles"
            onPress={toggleWifiOnly}
            accessory={
              <Toggle
                value={settings.wifiOnly}
                onValueChange={toggleWifiOnly}
                accessibilityLabel="Solo con Wi-Fi"
              />
            }
          />
        </SettingsGroup>

        <SettingsGroup title="Apariencia">
          {/* La app solo tiene modo oscuro: sin flecha, no hay nada que elegir. */}
          <SettingsRow
            icon={Moon}
            title="Tema"
            subtitle="Siempre en modo oscuro"
            value="Oscuro"
            accessory={null}
          />
        </SettingsGroup>

        <SettingsGroup title="Acerca de">
          <SettingsRow
            icon={Info}
            title="Versión"
            subtitle="Radio Perú"
            value={env.appVersion}
            onPress={() => navigation.navigate('About')}
          />
        </SettingsGroup>
      </ScrollView>

      <SleepTimerSheet visible={sheet === 'timer'} onClose={closeSheet} />
      <AudioQualitySheet
        visible={sheet === 'quality'}
        value={settings.audioQuality}
        onChange={quality => settings.set('audioQuality', quality)}
        onClose={closeSheet}
      />
    </>
  );
}

/** 15:30 */
function formatTime(ms: number): string {
  const date = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg.app },
  content: {
    gap: spacing.xl,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['2xl'],
  },
  title: { ...typography.h1, color: colors.text.primary },
});
