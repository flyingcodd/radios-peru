import {
  BottomTabBar,
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StyleSheet, View } from 'react-native';
import { MiniPlayer, usePlayer } from '../../features/player';
import { colors, typography } from '../../shared/config';
import { FavoritesScreen } from '../screens/FavoritesScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { ExploreNavigator } from './ExploreNavigator';
import type { RootStackParamList, TabParamList } from './types';
import { CompassIcon, Home, Heart, Menu } from 'lucide-react-native';

const Tab = createBottomTabNavigator<TabParamList>();

// TODO: cambiar los glifos por íconos reales cuando se elija librería de íconos.
const HomeTabIcon = ({ color }: { color: string }) => (
  <Home color={color} size={22} />
);
const ExploreTabIcon = ({ color }: { color: string }) => (
  <CompassIcon color={color} size={22} />
);
// Figma: el corazón va relleno cuando la tab está activa.
const FavoritesTabIcon = ({
  color,
  focused,
}: {
  color: string;
  focused: boolean;
}) => <Heart color={color} fill={focused ? color : 'none'} size={22} />;
const SettingsTabIcon = ({ color }: { color: string }) => (
  <Menu color={color} size={22} />
);

// El MiniPlayer va encima de la barra para que se vea en todas las tabs.
function TabBarWithMiniPlayer(props: BottomTabBarProps) {
  const { station, status, errorMessage, toggle } = usePlayer();
  // La barra se pinta fuera de las tabs: esto es la navegación del stack.
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <View style={styles.tabBarContainer}>
      <MiniPlayer
        station={station}
        status={status}
        errorMessage={errorMessage}
        onToggle={toggle}
        onPress={() => navigation.navigate('Player')}
      />
      <BottomTabBar {...props} />
    </View>
  );
}

const renderTabBar = (props: BottomTabBarProps) => (
  <TabBarWithMiniPlayer {...props} />
);

export function TabNavigator() {
  return (
    <Tab.Navigator
      tabBar={renderTabBar}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.brand.primaryLight,
        tabBarInactiveTintColor: colors.icon.secondary,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: typography.tabLabel,
        animation: 'shift',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Inicio', tabBarIcon: HomeTabIcon }}
      />
      <Tab.Screen
        name="Explore"
        component={ExploreNavigator}
        options={{
          title: 'Explorar',
          tabBarIcon: ExploreTabIcon,
        }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{ title: 'Favoritos', tabBarIcon: FavoritesTabIcon }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Ajustes', tabBarIcon: SettingsTabIcon }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: { backgroundColor: colors.bg.app },
  tabBar: {
    backgroundColor: colors.bg.surface,
    borderTopColor: colors.border.subtle,
  },
  icon: { fontSize: 22 },
});
