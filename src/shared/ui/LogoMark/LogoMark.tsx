import { Radio } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { colors, radius, shadows } from '../../config';

type Props = {
  /** Lado del cuadrado. @default 120 */
  size?: number;
  /** Tamaño del ícono de radio. @default 64 */
  iconSize?: number;
};

/** Logo de la app (Figma: Logo mark): cuadrado con degradado de marca. */
export function LogoMark({ size = 120, iconSize = 64 }: Props) {
  return (
    <View style={[styles.mark, { width: size, height: size }]}>
      <Radio color={colors.icon.primary} size={iconSize} />
    </View>
  );
}

const styles = StyleSheet.create({
  mark: {
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: `linear-gradient(135deg, ${colors.brand.primaryLight} 0%, ${colors.brand.primaryPressed} 71.429%)`,
    ...shadows.glowBrand,
  },
});
