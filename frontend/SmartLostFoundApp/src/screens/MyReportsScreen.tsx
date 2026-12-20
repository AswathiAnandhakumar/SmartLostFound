import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function MyReportsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Reports</Text>

      <Text style={styles.subtitle}>
        View and track your lost item reports here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#171717',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#AAAAAA',
    fontSize: 15,
    marginTop: 10,
    textAlign: 'center',
  },
});
