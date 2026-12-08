import { StyleSheet, View } from 'react-native';

type Props = {
  /** Distancia desde arriba del centro del brillo. @default 160 */
  top?: number;
  /** Lado del área del brillo. @default 460 */
  size?: number;
};

/**
 * Brillo rojo difuso detrás del encabezado (Figma: Glow, círculo de 240 px
 * desenfocado al 22 %). Se pone como primer hijo de la pantalla.
 */
export function Glow({ top = 160, size = 460 }: Props) {
  return (
    <View
      pointerEvents="none"
      style={[styles.glow, { top: top - size / 2, width: size, height: size }]}
    />
  );
}

const styles = StyleSheet.create({
  glow: {
    position: 'absolute',
    alignSelf: 'center',
    backgroundImage:
      'radial-gradient(circle, rgba(222, 46, 71, 0.22) 0%, rgba(222, 46, 71, 0.1) 30%, rgba(222, 46, 71, 0) 60%)',
  },
});
