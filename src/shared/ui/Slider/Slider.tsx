import { type ComponentRef, useRef, useState } from 'react';
import {
  PanResponder,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';
import { colors } from '../../config';

type Props = {
  /** Valor actual, de 0 a 1. */
  value: number;
  /** Se llama mientras se arrastra, con el valor nuevo (0 a 1). */
  onChange: (value: number) => void;
  /** Obligatorio: el control no tiene texto visible. */
  accessibilityLabel: string;
  /** Cuánto sube o baja con los gestos de accesibilidad. @default 0.1 */
  step?: number;
  /** Se suma a los estilos base. Úsalo para el ancho o el flex. */
  style?: StyleProp<ViewStyle>;
};

const THUMB = 16;

/**
 * Barra deslizante horizontal (Figma: Track del VolumeSlider). Se puede tocar
 * en cualquier punto o arrastrar el círculo.
 *
 * @example
 * <Slider value={volume} onChange={setVolume} accessibilityLabel="Volumen" />
 */
export function Slider({
  value,
  onChange,
  accessibilityLabel,
  step = 0.1,
  style,
}: Props) {
  const trackRef = useRef<ComponentRef<typeof View>>(null);
  const [width, setWidth] = useState(0);
  // El PanResponder se crea una sola vez: lee lo último por refs.
  const layout = useRef({ left: 0, width: 0 });
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const update = (pageX: number) => {
    const { left, width: w } = layout.current;
    if (w > 0) {
      onChangeRef.current(Math.min(1, Math.max(0, (pageX - left) / w)));
    }
  };

  const responder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      // Que el scroll o el gesto de cerrar no le roben el arrastre.
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: event => update(event.nativeEvent.pageX),
      onPanResponderMove: event => update(event.nativeEvent.pageX),
    }),
  ).current;

  const clamped = Math.min(1, Math.max(0, value));
  const fill = clamped * width;

  return (
    <View
      ref={trackRef}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={event =>
        onChange(
          Math.min(
            1,
            Math.max(
              0,
              clamped +
                (event.nativeEvent.actionName === 'increment' ? step : -step),
            ),
          ),
        )
      }
      onLayout={event => {
        setWidth(event.nativeEvent.layout.width);
        trackRef.current?.measureInWindow((left, _top, w) => {
          layout.current = { left, width: w };
        });
      }}
      style={[styles.container, style]}
      {...responder.panHandlers}
    >
      <View style={styles.track}>
        <View style={[styles.fill, { width: fill }]} />
      </View>
      <View
        pointerEvents="none"
        style={[styles.thumb, { left: fill - THUMB / 2 }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height: 20, justifyContent: 'center' },
  track: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    backgroundColor: colors.border.default,
  },
  fill: { height: 4, backgroundColor: colors.brand.primary },
  thumb: {
    position: 'absolute',
    width: THUMB,
    height: THUMB,
    borderRadius: THUMB / 2,
    backgroundColor: colors.text.onBrand,
  },
});
