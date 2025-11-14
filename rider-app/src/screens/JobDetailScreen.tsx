import { useMemo } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';

const placeholderJob = {
  id: 'job-1',
  type: 'delivery',
  place: 'Westlands',
  status: 'in_progress',
  address: 'Westlands, Nairobi',
};

type Props = NativeStackScreenProps<RootStackParamList, 'JobDetail'>;

export default function JobDetailScreen({ route, navigation }: Props) {
  const { jobId } = route.params;
  const job = useMemo(() => ({ ...placeholderJob, id: jobId }), [jobId]);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{job.place}</Text>
      <Text style={styles.label}>Type: {job.type}</Text>
      <Text style={styles.label}>Status: {job.status}</Text>
      <Text style={styles.label}>Address: {job.address}</Text>
      <View style={styles.actions}>
        <Button title="View Directions" onPress={() => navigation.navigate('Profile')} />
        <Button title="Mark as Done" onPress={() => {}} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 12,
  },
  actions: {
    marginTop: 32,
    gap: 12,
  },
});
