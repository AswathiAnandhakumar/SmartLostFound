import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function ReportLostScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Report Lost Item</Text>
      <Text style={styles.subtitle}>
        Report an item you lost on campus.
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
  },
});