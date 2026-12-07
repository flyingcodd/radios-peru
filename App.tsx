import { StatusBar } from 'react-native';
import { AppProviders } from './src/app/providers';
import { RootNavigator } from './src/app/navigation';

function App() {
  return (
    <AppProviders>
      <StatusBar barStyle="light-content" />
      <RootNavigator />
    </AppProviders>
  );
}

export default App;
