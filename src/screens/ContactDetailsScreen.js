import React, { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { getUser } from '../api/usersApi';
import useResource from '../api/useResource';
import DetailRow from '../components/DetailRow';
import ResourceStatus from '../components/ResourceStatus';

export default function ContactDetailsScreen({ route }) {
  const state = useResource(getUser, route.params.userId);
  const [dialerError, setDialerError] = useState('');
  if (!state.data) return <ResourceStatus {...state} message="Loading contact..." />;

  const user = state.data;
  const { address, company } = user;
  async function openDialer() {
    setDialerError('');
    const number = user.phone.split(/\s*x\s*/i)[0].replace(/[^\d+]/g, '');
    try {
      await Linking.openURL('tel:' + number);
    } catch {
      setDialerError('The phone dialer could not be opened.');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text accessibilityRole="header" style={styles.title}>{user.name}</Text>
      <DetailRow label="ID" value={String(user.id)} />
      <DetailRow label="Username" value={user.username} />
      <DetailRow label="Email" value={user.email} />
      <Text style={styles.label}>Phone</Text>
      <Pressable accessibilityRole="link" onPress={openDialer}>
        <Text style={styles.phone}>{user.phone}</Text>
      </Pressable>
      {dialerError ? <Text accessibilityLiveRegion="polite">{dialerError}</Text> : null}
      <DetailRow label="Website" value={user.website} />
      <Text accessibilityRole="header" style={styles.section}>Address</Text>
      <DetailRow label="Street" value={address.street} />
      <DetailRow label="Suite" value={address.suite} />
      <DetailRow label="City" value={address.city} />
      <DetailRow label="ZIP code" value={address.zipcode} />
      <DetailRow label="Latitude" value={address.geo.lat} />
      <DetailRow label="Longitude" value={address.geo.lng} />
      <Text accessibilityRole="header" style={styles.section}>Company</Text>
      <DetailRow label="Name" value={company.name} />
      <DetailRow label="Catch phrase" value={company.catchPhrase} />
      <DetailRow label="Business" value={company.bs} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20 },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 16 },
  label: { fontWeight: '700' },
  phone: { color: '#145caa', textDecorationLine: 'underline', paddingVertical: 10 },
  section: { fontSize: 20, fontWeight: '700', marginVertical: 12 },
});