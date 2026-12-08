import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback } from 'react';
import { usePlayer } from '../../features/player';
import type { Station } from '../../features/stations';
import type { RootStackParamList } from './types';

/**
 * Lo que pasa al tocar una emisora en cualquier lista: empieza a sonar y se
 * abre el reproductor. La lista de la que viene es la cola de
 * anterior/siguiente.
 *
 * @example
 * const openStation = useOpenStation();
 * <StationRow onPress={station => openStation(station, stations)} />
 */
export function useOpenStation() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { play } = usePlayer();
  return useCallback(
    (station: Station, queue: Station[]) => {
      play(station, queue);
      navigation.navigate('Player');
    },
    [navigation, play],
  );
}
