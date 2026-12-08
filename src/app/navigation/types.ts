import type { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  Home: undefined;
  Explore: undefined;
  Favorites: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList>;
  About: undefined;
  Support: undefined;
  PrivacyPolicy: undefined;
  Licenses: undefined;
  /** Reproductor completo de la emisora que está sonando. */
  Player: undefined;
};
