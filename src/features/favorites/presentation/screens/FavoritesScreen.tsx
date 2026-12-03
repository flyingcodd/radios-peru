import { StyleSheet, Text, View } from 'react-native';
import { colors, typography } from '../../../../shared/config';

// Tab "Favoritos".
export function FavoritesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Favoritos</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.app,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { ...typography.h2, color: colors.text.primary },
});
