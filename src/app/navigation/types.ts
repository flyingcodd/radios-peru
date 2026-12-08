import type { NavigatorScreenParams } from '@react-navigation/native';
import type { StationGenre } from '../../features/stations';

export type ExploreStackParamList = {
  ExploreHome: undefined;
  Genre: { genre: StationGenre };
};

export type TabParamList = {
  Home: undefined;
  Explore: NavigatorScreenParams<ExploreStackParamList> | undefined;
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
