import { useEffect, useMemo, useRef, type ReactNode } from 'react';
import {
  Animated as RNAnimated,
  Modal,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, shadows, spacing, typography } from '../../config';

type Props = {
  visible: boolean;
  /** Tocar fuera, arrastrar hacia abajo, el botón atrás de Android o "Cancelar". */
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

/** Fracción del alto de la hoja que hay que arrastrar para cerrarla. */
const CLOSE_DISTANCE = 0.3;
/** Velocidad (px/ms) a partir de la cual un deslizamiento rápido la cierra. */
const CLOSE_VELOCITY = 1;

/**
 * Hoja que sube desde abajo sobre un fondo oscuro (Figma: Sheet).
 * Se cierra arrastrándola hacia abajo.
 *
 * @example
 * <BottomSheet visible={open} onClose={close} title="Temporizador">
 *   <OptionRow ... />
 * </BottomSheet>
 */
export function BottomSheet({
  visible,
  onClose,
  title,
  subtitle,
  children,
}: Props) {
  const insets = useSafeAreaInsets();
  const dragY = useRef(new RNAnimated.Value(0)).current;
  const sheetHeight = useRef(1);
  // El PanResponder se crea una vez: lee onClose desde una ref.
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Cada vez que se abre, la hoja empieza sin desplazamiento.
  useEffect(() => {
    if (visible) {
      dragY.setValue(0);
    }
  }, [visible, dragY]);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        // Un toque en una zona sin botones (asa, título, huecos) ya es de la
        // hoja: en Android, si nadie toma el toque al empezar, los
        // movimientos no llegan al PanResponder y no se podría arrastrar.
        // Las opciones y botones lo reclaman antes (son más profundos), así
        // que sus toques siguen funcionando.
        onStartShouldSetPanResponder: () => true,
        // Si el dedo empezó sobre una opción, la hoja se lo quita en cuanto
        // se mueve hacia abajo (fase de captura: antes que los hijos).
        onMoveShouldSetPanResponderCapture: (_, g) =>
          g.dy > 6 && Math.abs(g.dy) > Math.abs(g.dx),
        onPanResponderMove: (_, g) => dragY.setValue(Math.max(0, g.dy)),
        onPanResponderRelease: (_, g) => {
          const shouldClose =
            g.dy > sheetHeight.current * CLOSE_DISTANCE ||
            g.vy > CLOSE_VELOCITY;
          if (shouldClose) {
            RNAnimated.timing(dragY, {
              toValue: sheetHeight.current,
              duration: 180,
              useNativeDriver: true,
            }).start(() => onCloseRef.current());
          } else {
            RNAnimated.spring(dragY, {
              toValue: 0,
              bounciness: 4,
              useNativeDriver: true,
            }).start();
          }
        },
        onPanResponderTerminate: () =>
          RNAnimated.spring(dragY, {
            toValue: 0,
            useNativeDriver: true,
          }).start(),
      }),
    [dragY],
  );

  // El fondo se aclara a medida que la hoja baja.
  const scrimOpacity = dragY.interpolate({
    inputRange: [0, 400],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onClose}
    >
      <Animated.View entering={FadeIn.duration(200)} style={styles.fill}>
        <RNAnimated.View style={[styles.scrim, { opacity: scrimOpacity }]}>
          <Pressable
            style={StyleSheet.absoluteFill}
            accessibilityRole="button"
            accessibilityLabel="Cerrar"
            onPress={onClose}
          />
        </RNAnimated.View>
      </Animated.View>
      <Animated.View
        entering={SlideInDown.duration(260)}
        style={styles.sheetPosition}
      >
        <RNAnimated.View
          {...panResponder.panHandlers}
          onLayout={e => {
            sheetHeight.current = e.nativeEvent.layout.height;
          }}
          style={[
            styles.sheet,
            {
              paddingBottom: insets.bottom + spacing.lg,
              transform: [{ translateY: dragY }],
            },
          ]}
          accessibilityViewIsModal
        >
          <View style={styles.handle} />
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          </View>
          {children}
        </RNAnimated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fill: { ...StyleSheet.absoluteFill },
  scrim: {
    ...StyleSheet.absoluteFill,
    // El 65 % va en el color, no en `opacity`: FadeIn anima la opacidad de
    // 0 a 1 y la pisaría, dejando el fondo negro sólido.
    backgroundColor: `${colors.scrim}A6`,
  },
  sheetPosition: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  sheet: {
    gap: spacing.lg,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.bg.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    ...shadows.sheet,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border.default,
  },
  header: { gap: spacing.xs, paddingLeft: spacing.sm, paddingTop: spacing.sm },
  title: { ...typography.h2, color: colors.text.primary },
  subtitle: { ...typography.bodyMedium, color: colors.text.secondary },
});
