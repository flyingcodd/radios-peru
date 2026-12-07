import {
  BottomTabBar,
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, View } from 'react-native';
import { FavoritesScreen } from '../../features/favorites';
import { MiniPlayer } from '../../features/player';
import { ExploreScreen } from '../../features/stations';
import { colors, typography } from '../../shared/config';
import { HomeScreen } from '../screens/HomeScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

// TODO: cambiar los glifos por íconos reales cuando se elija librería de íconos.
const tabIcon =
  (glyph: string) =>
  ({ color }: { color: string }) => (
    <Text style={[styles.icon, { color }]}>{glyph}</Text>
  );

// El MiniPlayer va encima de la barra para que se vea en todas las tabs.
function TabBarWithMiniPlayer(props: BottomTabBarProps) {
  return (
    <View style={styles.tabBarContainer}>
      {/* TODO: station e isPlaying salen del store del reproductor. */}
      <MiniPlayer station={null} isPlaying={false} onToggle={() => {}} />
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
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Inicio', tabBarIcon: tabIcon('⌂') }}
      />
      <Tab.Screen
        name="Explore"
        component={ExploreScreen}
        options={{ title: 'Explorar', tabBarIcon: tabIcon('◎') }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{ title: 'Favoritos', tabBarIcon: tabIcon('♡') }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Ajustes', tabBarIcon: tabIcon('☰') }}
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
