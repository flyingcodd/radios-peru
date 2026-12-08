import { StatusBar } from 'react-native';
import { AppProviders } from './src/app/providers';
import { AudioEngine } from './src/features/player';
import { RootNavigator } from './src/app/navigation';
import { useSettingsStore } from './src/features/settings';

function App() {
  // App conecta settings con player: ninguna de las dos features conoce a la otra.
  const playInBackground = useSettingsStore(state => state.backgroundPlayback);
  return (
    <AppProviders>
      <StatusBar barStyle="light-content" />
      <RootNavigator />
      {/* Motor de audio global e invisible: sigue sonando al cambiar de pantalla. */}
      <AudioEngine playInBackground={playInBackground} />
    </AppProviders>
  );
}

export default App;
