import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import type { Station, StationError } from '../../features/stations';
import { colors, spacing, typography } from '../../shared/config';
import { Button } from '../../shared/ui';

type Props = {
  stations: Station[] | undefined;
  isLoading: boolean;
  error: StationError | null;
  onRetry: () => void;
  emptyText: string;
  renderRows: (stations: Station[]) => ReactNode;
};

/** Lista de emisoras con sus estados de carga, error y vacío. */
export function StationList({
  stations,
  isLoading,
  error,
  onRetry,
  emptyText,
  renderRows,
}: Props) {
  if (isLoading) {
    return (
      <ActivityIndicator color={colors.brand.primary} style={styles.state} />
    );
  }
  if (error) {
    return (
      <View style={[styles.state, styles.stateBox]}>
        <Text style={styles.stateText}>
          {error.kind === 'network'
            ? 'Sin conexión. Revisa tu internet.'
            : 'El servicio de emisoras no responde.'}
        </Text>
        <Button title="Reintentar" onPress={onRetry} />
      </View>
    );
  }
  if (!stations?.length) {
    return <Text style={[styles.state, styles.stateText]}>{emptyText}</Text>;
  }
  return <View style={styles.rows}>{renderRows(stations)}</View>;
}

const styles = StyleSheet.create({
  rows: { paddingHorizontal: spacing.lg },
  state: { marginTop: spacing.lg, paddingHorizontal: spacing.lg },
  stateBox: { alignItems: 'center', gap: spacing.md },
  stateText: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
    textAlign: 'center',
  },
});
