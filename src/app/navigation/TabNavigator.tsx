import {
  BottomTabBar,
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, View } from 'react-native';
import { FavoritesScreen } from '../../features/favorites';
import { MiniPlayer, usePlayer } from '../../features/player';
import { ExploreScreen } from '../../features/stations';
import { colors, typography } from '../../shared/config';
import { HomeScreen } from '../screens/HomeScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import type { TabParamList } from './types';
import { CompassIcon } from 'lucide-react-native';

const Tab = createBottomTabNavigator<TabParamList>();

// TODO: cambiar los glifos por íconos reales cuando se elija librería de íconos.
const HomeTabIcon = ({ color }: { color: string }) => (
  <Text style={[styles.icon, { color }]}>⌂</Text>
);
const ExploreTabIcon = ({ color }: { color: string }) => (
  <CompassIcon color={color} size={22} />
);
const FavoritesTabIcon = ({ color }: { color: string }) => (
  <Text style={[styles.icon, { color }]}>♡</Text>
);
const SettingsTabIcon = ({ color }: { color: string }) => (
  <Text style={[styles.icon, { color }]}>☰</Text>
);

// El MiniPlayer va encima de la barra para que se vea en todas las tabs.
function TabBarWithMiniPlayer(props: BottomTabBarProps) {
  const { station, status, toggle } = usePlayer();
  return (
    <View style={styles.tabBarContainer}>
      <MiniPlayer station={station} status={status} onToggle={toggle} />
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
        component={ExploreScreen}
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
    backgroundColor: colors.bg.app,
    borderTopColor: colors.border.subtle,
  },
  icon: { fontSize: 22 },
});
