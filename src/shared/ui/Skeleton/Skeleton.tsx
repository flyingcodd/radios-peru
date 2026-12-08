import { useEffect } from 'react';
import type { DimensionValue, StyleProp, ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { colors, radius as radii } from '../../config';

type Props = {
  width: DimensionValue;
  height: DimensionValue;
  /** @default radius.xs */
  radius?: number;
  /** Se suma a los estilos base: margin, alignSelf, etc. */
  style?: StyleProp<ViewStyle>;
};

/**
 * Bloque gris que ocupa el lugar de un contenido mientras carga
 * (Figma: Skeleton, color/bg/surfaceRaised al 80 %). Late suavemente.
 *
 * @example
 * <Skeleton width={110} height={14} />
 */
export function Skeleton({ width, height, radius = radii.xs, style }: Props) {
  const opacity = useSharedValue(0.8);
  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.4, { duration: 900, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [opacity]);
  const animated = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        {
          width,
          height,
          borderRadius: radius,
          backgroundColor: colors.bg.surfaceRaised,
        },
        animated,
        style,
      ]}
    />
  );
}
