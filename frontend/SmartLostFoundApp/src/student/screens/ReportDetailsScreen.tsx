import React, {useState} from 'react';
import {Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Alert} from 'react-native';
import {updateReport, deleteReport} from '../../services/lostItemServices';

const fields = [
  {key: 'itemName', label: 'Item name'},
  {key: 'description', label: 'Description'},
  {key: 'location', label: 'Last seen at'},
] as const;

export default function ReportDetailsScreen({navigation, route}: any) {
  const token = route.params.token;
  const [report, setReport] = useState(route.params.report);
  const [draft, setDraft] = useState(report);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      const updated = await updateReport(
        report.id,
        {itemName: draft.itemName, description: draft.description, location: draft.location},
        token,
      );
      setReport(updated);
      setEditing(false);
    } catch (e: any) {
      Alert.alert('Not saved', e.message);
    } finally {
      setSaving(false);
    }
  };
    const remove = () => {
    Alert.alert('Remove report?', 'This cannot be undone.', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteReport(report.id, token);
            navigation.goBack();
          } catch (e: any) {
            Alert.alert('Not removed', e.message);
          }
        },
      },
    ]);
  };

  const startEdit = () => {
    setDraft(report);
    setEditing(true);
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>‹ Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{editing ? 'Edit Report' : 'Report Details'}</Text>

      {fields.map(({key, label}) => (
        <React.Fragment key={key}>
          <Text style={styles.label}>{label}</Text>
          {editing ? (
            <TextInput
              style={styles.input}
              value={draft[key]}
              multiline={key === 'description'}
              onChangeText={text => setDraft({...draft, [key]: text})}
            />
          ) : (
            <Text style={styles.value}>{report[key]}</Text>
          )}
        </React.Fragment>
      ))}

      <Text style={styles.label}>Status</Text>
      <Text style={styles.value}>{report.status}</Text>
      <Text style={styles.label}>Reported on</Text>
      <Text style={styles.value}>{new Date(report.createdAt).toDateString()}</Text>

      <TouchableOpacity style={styles.button} disabled={saving} onPress={editing ? save : startEdit}>
        <Text style={styles.buttonText}>
          {saving ? 'Saving...' : editing ? 'Save changes' : 'Edit report'}
        </Text>
      </TouchableOpacity>

      {editing && !saving && (
        <TouchableOpacity onPress={() => setEditing(false)}>
          <Text style={styles.back}>Cancel</Text>
        </TouchableOpacity>
      )}
            {!editing && (
        <TouchableOpacity onPress={remove}>
          <Text style={[styles.back, {color: '#FF6B6B', textAlign: 'center'}]}>
            Remove report
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#171717', padding: 20},
  back: {color: '#AAA', fontSize: 16, paddingVertical: 14},
  title: {color: 'white', fontSize: 24, fontWeight: 'bold'},
  label: {color: '#AAA', fontSize: 13, marginTop: 18},
  value: {color: 'white', fontSize: 16, marginTop: 5},
  input: {backgroundColor: '#252525', color: 'white', borderWidth: 1, borderColor: '#444', borderRadius: 8, padding: 12, marginTop: 6},
  button: {backgroundColor: '#526CE5', borderRadius: 10, padding: 15, alignItems: 'center', marginTop: 28},
  buttonText: {color: 'white', fontSize: 16, fontWeight: 'bold'},
});