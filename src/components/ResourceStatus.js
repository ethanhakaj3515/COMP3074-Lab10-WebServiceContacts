import React from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native';

export default function ResourceStatus({ loading, error, retry, message }) {
  return (
    <View style={styles.center}>
      {loading ? <ActivityIndicator size="large" /> : null}
      <Text accessibilityLiveRegion="polite" style={styles.message}>{loading ? message : error}</Text>
      {error ? <Button title="Retry" onPress={retry} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  message: { marginVertical: 12, textAlign: 'center' },
});