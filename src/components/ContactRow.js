import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

export default function ContactRow({ user, onPress }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.row}>
      <Text style={styles.name}>{user.name}</Text>
      <Text>{user.email}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { padding: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#aab3bd' },
  name: { fontSize: 18, fontWeight: '600', marginBottom: 4 },
});