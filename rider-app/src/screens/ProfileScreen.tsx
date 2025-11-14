import { View, Text, StyleSheet } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>John Doe</Text>
      <Text style={styles.meta}>Rider ID: RDR-001</Text>
      <Text style={styles.meta}>Phone: +254 700 000000</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },
  meta: {
    fontSize: 16,
    marginBottom: 8,
  },
});
