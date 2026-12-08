import { StyleSheet, View } from 'react-native';

type Props = {
  /** Distancia desde arriba del centro del brillo. @default 160 */
  top?: number;
  /** Lado del área del brillo. @default 460 */
  size?: number;
  /**
   * `soft`: círculo de 240 px desenfocado al 22 % (encabezados).
   * `strong`: círculo de 360 px al 35 % con blur 70 (splash).
   * @default 'soft'
   */
  intensity?: 'soft' | 'strong';
};

/**
 * Brillo rojo difuso (Figma: Glow). Se pone como primer hijo de la pantalla.
 */
export function Glow({ top = 160, size = 460, intensity = 'soft' }: Props) {
  return (
    <View
      pointerEvents="none"
      style={[
        styles.glow,
        styles[intensity],
        { top: top - size / 2, width: size, height: size },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  glow: {
    position: 'absolute',
    alignSelf: 'center',
  },
  soft: {
    backgroundImage:
      'radial-gradient(circle, rgba(222, 46, 71, 0.22) 0%, rgba(222, 46, 71, 0.1) 30%, rgba(222, 46, 71, 0) 60%)',
  },
  // Aproxima el desenfoque gaussiano del círculo; las paradas están en % de
  // la esquina más lejana (≈ 0.707 × size).
  strong: {
    backgroundImage:
      'radial-gradient(circle, rgba(222, 46, 71, 0.34) 0%, rgba(222, 46, 71, 0.3) 22%, rgba(222, 46, 71, 0.18) 40%, rgba(222, 46, 71, 0.06) 55%, rgba(222, 46, 71, 0) 70%)',
  },
});
