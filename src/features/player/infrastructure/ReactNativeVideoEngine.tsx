import { useRef } from 'react';
import { StyleSheet } from 'react-native';
import Video, { type VideoRef } from 'react-native-video';
import { useStationLogoUrl } from '../../stations';
import { usePlayerStore } from '../presentation/store/playerStore';
import { useSleepTimer } from './sleepTimer/useSleepTimer';

/**
 * ADAPTADOR: motor de audio con react-native-video. Se monta una sola vez
 * (en App) y no se ve: lee la emisora y el estado del store y le devuelve los
 * eventos reales del reproductor. Para cambiar de librería se reemplaza solo
 * este componente.
 */
type Props = {
  /** Seguir sonando con la pantalla apagada o en otra app. @default true */
  playInBackground?: boolean;
};

export function ReactNativeVideoEngine({ playInBackground = true }: Props) {
  const station = usePlayerStore(state => state.station);
  const status = usePlayerStore(state => state.status);
  const session = usePlayerStore(state => state.session);
  const engine = usePlayerStore(state => state.engine);
  const volume = usePlayerStore(state => state.volume);
  const logoUrl = useStationLogoUrl(station);
  // ExoPlayer avisa "no está sonando" también mientras carga el buffer:
  // sin esto, cada corte de red se vería como una pausa del usuario.
  const isBuffering = useRef(false);
  const videoRef = useRef<VideoRef>(null);

  useSleepTimer(() => {
    usePlayerStore.getState().expireSleepTimer();
    // Con la pantalla apagada React puede tardar en volver a dibujar y el
    // prop `paused` no llegaría a tiempo: se pausa el reproductor nativo
    // directamente. Al reanudar se monta un reproductor nuevo (key).
    videoRef.current?.pause();
  });

  if (!station) {
    return null;
  }

  return (
    <Video
      // Emisora nueva o reanudar = reproductor nuevo conectado en vivo.
      key={`${station.id}-${session}`}
      ref={videoRef}
      source={{
        uri: station.streamUrl,
        // Lo que se ve en la notificación y en la pantalla de bloqueo.
        metadata: {
          title: station.name,
          artist: station.city ? `En vivo · ${station.city}` : 'En vivo',
          imageUri: logoUrl,
        },
      }}
      paused={status === 'paused' || status === 'error'}
      volume={volume}
      playInBackground={playInBackground}
      playWhenInactive={playInBackground}
      ignoreSilentSwitch="ignore"
      showNotificationControls
      style={styles.hidden}
      onLoadStart={() => engine.buffering(true)}
      onBuffer={({ isBuffering: buffering }) => {
        isBuffering.current = buffering;
        engine.buffering(buffering);
      }}
      onPlaybackStateChanged={({ isPlaying }) => {
        if (isPlaying || !isBuffering.current) {
          engine.playbackChanged(isPlaying);
        }
      }}
      onError={() => engine.failed()}
    />
  );
}

const styles = StyleSheet.create({
  hidden: { position: 'absolute', width: 0, height: 0 },
});
