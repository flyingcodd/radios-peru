import {
  DarkTheme,
  NavigationContainer,
  type Theme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors, fontFamily } from '../../shared/config';
import {
  AboutRoute,
  LicensesRoute,
  PrivacyPolicyRoute,
  SupportRoute,
} from './aboutRoutes';
import { PlayerScreen } from '../screens/PlayerScreen';
import { TabNavigator } from './TabNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.brand.primary,
    background: colors.bg.app,
    card: colors.bg.app,
    text: colors.text.primary,
    border: colors.border.subtle,
  },
  fonts: {
    regular: { fontFamily: fontFamily.regular, fontWeight: 'normal' },
    medium: { fontFamily: fontFamily.medium, fontWeight: 'normal' },
    bold: { fontFamily: fontFamily.bold, fontWeight: 'normal' },
    heavy: { fontFamily: fontFamily.extraBold, fontWeight: 'normal' },
  },
};

export function RootNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
      >
        <Stack.Screen name="Tabs" component={TabNavigator} />
        <Stack.Screen name="About" component={AboutRoute} />
        <Stack.Screen name="Support" component={SupportRoute} />
        <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyRoute} />
        <Stack.Screen name="Licenses" component={LicensesRoute} />
        <Stack.Screen
          name="Player"
          component={PlayerScreen}
          // Sube desde abajo y se cierra deslizando hacia abajo (iOS).
          options={{
            animation: 'slide_from_bottom',
            gestureDirection: 'vertical',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
