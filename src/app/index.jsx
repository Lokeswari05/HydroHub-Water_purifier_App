import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Welcome to HydroHub
      </Text>

      <Text style={styles.subtitle}>
        Pure Water. Healthy Life.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#087E8B',
  },

  subtitle: {
    fontSize: 16,
    color: '#555555',
    marginTop: 10,
  },
});