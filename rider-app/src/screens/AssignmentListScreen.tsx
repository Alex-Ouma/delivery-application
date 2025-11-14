import { useCallback, useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';

const SAMPLE_JOBS = [
  {
    id: 'job-1',
    type: 'delivery',
    place: 'Westlands',
    status: 'pending',
  },
  {
    id: 'job-2',
    type: 'collection',
    place: 'Kilimani',
    status: 'in_progress',
  },
];

type Props = NativeStackScreenProps<RootStackParamList, 'Assignments'>;

export default function AssignmentListScreen({ navigation }: Props) {
  const data = useMemo(() => SAMPLE_JOBS, []);

  const handlePress = useCallback(
    (jobId: string) => {
      navigation.navigate('JobDetail', { jobId });
    },
    [navigation],
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => handlePress(item.id)}>
            <Text style={styles.title}>{item.place}</Text>
            <Text>{item.type.toUpperCase()}</Text>
            <Text>Status: {item.status}</Text>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<Text>No assignments assigned yet.</Text>}
        contentContainerStyle={data.length === 0 ? styles.empty : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f7fb',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  separator: {
    height: 12,
  },
  empty: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
