import { Children, Fragment, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../config';

type Props = {
  /** Título del grupo, se muestra en mayúsculas. Opcional. */
  title?: string;
  /** 'brand' resalta la tarjeta (fondo y borde rojos). @default 'default' */
  tone?: 'default' | 'brand';
  /** Filas del grupo, normalmente `SettingsRow`. Se separan con una línea. */
  children: ReactNode;
};

/**
 * Tarjeta que agrupa filas de ajustes bajo un título.
 *
 * @example
 * <SettingsGroup title="Apariencia">
 *   <SettingsRow icon={Moon} title="Tema" value="Oscuro" />
 * </SettingsGroup>
 */
export function SettingsGroup({ title, tone = 'default', children }: Props) {
  const rows = Children.toArray(children);
  return (
    <View style={styles.group}>
      {title && <Text style={styles.title}>{title}</Text>}
      <View style={[styles.card, tone === 'brand' && styles.cardBrand]}>
        {rows.map((row, i) => (
          <Fragment key={i}>
            {i > 0 && <View style={styles.divider} />}
            {row}
          </Fragment>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: spacing.sm },
  title: { ...typography.overline, color: colors.text.tertiary },
  card: {
    backgroundColor: colors.bg.surface,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  cardBrand: {
    backgroundColor: colors.bg.brandSubtle,
    borderColor: colors.brand.primary,
  },
  divider: { height: 1, backgroundColor: colors.border.subtle },
});
