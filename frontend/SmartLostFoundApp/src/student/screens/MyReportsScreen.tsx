import React, {useCallback, useState} from 'react';
import {View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {getMyReports, Report} from '../../services/lostItemServices';

const filters = ['All', 'Pending', 'Found'];
const matches = (r: Report, f: string) => f === 'All' || r.status === f.toUpperCase();

export default function MyReportsScreen({navigation, route}: any) {
  const token = route.params?.token;
  const [reports, setReports] = useState<Report[]>([]);
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setReports(await getMyReports(token));
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  // Reloads every time you open this screen
  useFocusEffect(useCallback(() => {
    load();
  }, [load]));

  const data = reports.filter(r =>
    matches(r, filter) &&
    `${r.itemName} ${r.location}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Reports</Text>

      <TextInput
        style={styles.search}
        placeholder="Search by item or place"
        placeholderTextColor="#999"
        value={query}
        onChangeText={setQuery}
      />

      <View style={styles.tabs}>
        {filters.map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.tab, filter === f && styles.tabActive]}
            onPress={() => setFilter(f)}>
            <Text style={styles.count}>{reports.filter(r => matches(r, f)).length}</Text>
            <Text style={styles.tabText}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {error !== '' && <Text style={styles.message}>{error}</Text>}

      <FlatList
        data={data}
        keyExtractor={item => item.id}
        refreshing={loading}
        onRefresh={load}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          loading || error ? null : <Text style={styles.message}>No reports found.</Text>
        }
        renderItem={({item}) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('ReportDetails', {report: item, token})}>
            <Text style={styles.icon}>📦</Text>
            <View style={styles.info}>
              <Text style={styles.name}>{item.itemName}</Text>
              <Text style={styles.meta}>📍 {item.location}</Text>
              <Text style={styles.meta}>📅 {new Date(item.createdAt).toDateString()}</Text>
              <Text style={styles.status}>{item.status}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#171717'},
  title: {color: 'white', fontSize: 24, fontWeight: 'bold', padding: 18},
  search: {backgroundColor: 'white', color: '#222', marginHorizontal: 18, borderRadius: 14, paddingHorizontal: 15, height: 46},
  tabs: {flexDirection: 'row', paddingHorizontal: 13, marginVertical: 14},
  tab: {flex: 1, alignItems: 'center', paddingVertical: 10, marginHorizontal: 5, borderRadius: 14, backgroundColor: '#2A2A2A'},
  tabActive: {backgroundColor: '#526CE5'},
  count: {color: 'white', fontSize: 20, fontWeight: 'bold'},
  tabText: {color: '#DDD', fontSize: 12},
  list: {paddingHorizontal: 18, paddingBottom: 18},
  card: {flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', borderRadius: 16, padding: 14, marginBottom: 12},
  icon: {fontSize: 30},
  info: {flex: 1, marginLeft: 14},
  name: {color: '#222', fontSize: 16, fontWeight: '600'},
  meta: {color: '#666', fontSize: 12, marginTop: 4},
  status: {color: '#526CE5', fontSize: 12, fontWeight: 'bold', marginTop: 8},
  arrow: {color: '#777', fontSize: 28},
  message: {color: '#AAA', textAlign: 'center', margin: 20},
});