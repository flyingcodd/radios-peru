import { useRef } from 'react';
import { StyleSheet } from 'react-native';
import Video from 'react-native-video';
import { usePlayerStore } from '../presentation/store/playerStore';

/**
 * ADAPTADOR: motor de audio con react-native-video. Se monta una sola vez
 * (en App) y no se ve: lee la emisora y el estado del store y le devuelve los
 * eventos reales del reproductor. Para cambiar de librería se reemplaza solo
 * este componente.
 */
export function ReactNativeVideoEngine() {
  const station = usePlayerStore(state => state.station);
  const status = usePlayerStore(state => state.status);
  const session = usePlayerStore(state => state.session);
  const engine = usePlayerStore(state => state.engine);
  // ExoPlayer avisa "no está sonando" también mientras carga el buffer:
  // sin esto, cada corte de red se vería como una pausa del usuario.
  const isBuffering = useRef(false);

  if (!station) {
    return null;
  }

  return (
    <Video
      // Emisora nueva o reanudar = reproductor nuevo conectado en vivo.
      key={`${station.id}-${session}`}
      source={{
        uri: station.streamUrl,
        // Lo que se ve en la notificación y en la pantalla de bloqueo.
        metadata: {
          title: station.name,
          artist: station.city ? `En vivo · ${station.city}` : 'En vivo',
          imageUri: station.logoUrl,
        },
      }}
      paused={status === 'paused' || status === 'error'}
      playInBackground
      playWhenInactive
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
