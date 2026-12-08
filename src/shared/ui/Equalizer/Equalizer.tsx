import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { colors } from '../../config';

type Props = {
  /** Lado del cuadro en px. @default 20 */
  size?: number;
  /** Anima las barras. En false quedan quietas (p. ej. en pausa). @default true */
  animated?: boolean;
  /** @default colors.brand.primaryLight */
  color?: string;
};

// Alturas de Figma (sobre 20 px) y un desfase por barra para que no
// suban todas a la vez.
const BARS = [
  { height: 8 / 20, delay: 0 },
  { height: 16 / 20, delay: 180 },
  { height: 11 / 20, delay: 360 },
  { height: 14 / 20, delay: 90 },
];

/**
 * Indicador de "sonando en vivo": cuatro barras que suben y bajan.
 *
 * @example
 * <Equalizer size={14} animated={isPlaying} />
 */
export function Equalizer({
  size = 20,
  animated = true,
  color = colors.brand.primaryLight,
}: Props) {
  const barWidth = Math.max(2, Math.round(size * 0.15));
  return (
    <View
      style={[styles.box, { width: size, height: size }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {BARS.map((bar, i) => (
        <Bar
          key={i}
          max={size}
          rest={bar.height * size}
          delay={bar.delay}
          width={barWidth}
          color={color}
          animated={animated}
        />
      ))}
    </View>
  );
}

function Bar({
  max,
  rest,
  delay,
  width,
  color,
  animated,
}: {
  max: number;
  rest: number;
  delay: number;
  width: number;
  color: string;
  animated: boolean;
}) {
  const height = useSharedValue(rest);

  useEffect(() => {
    if (!animated) {
      cancelAnimation(height);
      height.value = withTiming(rest, { duration: 200 });
      return;
    }
    height.value = withDelay(
      delay,
      withRepeat(
        withTiming(max * 0.25, {
          duration: 420,
          easing: Easing.inOut(Easing.quad),
        }),
        -1,
        true,
      ),
    );
    return () => cancelAnimation(height);
  }, [animated, delay, height, max, rest]);

  const style = useAnimatedStyle(() => ({ height: height.value }));

  return (
    <Animated.View
      style={[styles.bar, { width, backgroundColor: color }, style]}
    />
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 2,
  },
  bar: { borderRadius: 2 },
});
