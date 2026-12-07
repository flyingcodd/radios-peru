import { StatusBar } from 'react-native';
import { AppProviders } from './src/app/providers';
import { AudioEngine } from './src/features/player';
import { RootNavigator } from './src/app/navigation';

function App() {
  return (
    <AppProviders>
      <StatusBar barStyle="light-content" />
      <RootNavigator />
      {/* Motor de audio global e invisible: sigue sonando al cambiar de pantalla. */}
      <AudioEngine />
    </AppProviders>
  );
}

export default App;
