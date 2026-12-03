import { StyleSheet, Text, View } from 'react-native';
import { colors, typography } from '../../shared/config';

// Tab "Ajustes".
export function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Ajustes</Text>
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
