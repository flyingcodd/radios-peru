import { Search, X } from 'lucide-react-native';
import {
  Pressable,
  type StyleProp,
  StyleSheet,
  TextInput,
  type TextInputProps,
  View,
  type ViewStyle,
} from 'react-native';
import { colors, radius, spacing, typography } from '../../config';

type Props = Omit<TextInputProps, 'style' | 'value' | 'onChangeText'> & {
  value: string;
  onChangeText: (text: string) => void;
  /**
   * Se suma a los estilos del contenedor (no los reemplaza).
   * Úsalo para ajustes de layout: margin, alignSelf.
   */
  style?: StyleProp<ViewStyle>;
};

/**
 * Campo de búsqueda con ícono y botón para borrar. Acepta todas las props
 * de `TextInput` (excepto `style`).
 *
 * @example
 * <SearchBar value={query} onChangeText={setQuery} placeholder="Buscar" />
 */
export function SearchBar({ value, onChangeText, style, ...rest }: Props) {
  return (
    <View style={[styles.container, style]}>
      <Search color={colors.icon.tertiary} size={20} />
      <TextInput
        returnKeyType="search"
        autoCorrect={false}
        clearButtonMode="never"
        placeholderTextColor={colors.text.tertiary}
        selectionColor={colors.brand.primaryLight}
        {...rest}
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
      />
      {value.length > 0 && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Borrar búsqueda"
          hitSlop={spacing.sm}
          onPress={() => onChangeText('')}
        >
          <X color={colors.icon.secondary} size={20} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    height: 48,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border.default,
    backgroundColor: colors.bg.surfaceRaised,
  },
  input: {
    ...typography.bodyLarge,
    flex: 1,
    color: colors.text.primary,
    // Android agrega padding vertical propio al TextInput.
    paddingVertical: 0,
  },
});
