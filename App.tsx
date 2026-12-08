import { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';
import { AppProviders } from './src/app/providers';
import { AudioEngine } from './src/features/player';
import { RootNavigator } from './src/app/navigation';
import { SplashScreen } from './src/app/screens/SplashScreen';
import { useSettingsStore } from './src/features/settings';

/** Figma: el splash pasa a Inicio tras 1.5 s. */
const SPLASH_DURATION_MS = 1500;

function App() {
  // App conecta settings con player: ninguna de las dos features conoce a la otra.
  const playInBackground = useSettingsStore(state => state.backgroundPlayback);
  // Inicio se monta debajo desde el arranque, así ya está cargando al quitar el splash.
  const [showSplash, setShowSplash] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AppProviders>
      <StatusBar barStyle="light-content" />
      <RootNavigator />
      {/* Motor de audio global e invisible: sigue sonando al cambiar de pantalla. */}
      <AudioEngine playInBackground={playInBackground} />
      {showSplash && <SplashScreen />}
    </AppProviders>
  );
}

export default App;
