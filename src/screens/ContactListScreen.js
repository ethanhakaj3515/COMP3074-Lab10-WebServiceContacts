import React from 'react';
import { FlatList, Text } from 'react-native';
import { getUsers } from '../api/usersApi';
import useResource from '../api/useResource';
import ContactRow from '../components/ContactRow';
import ResourceStatus from '../components/ResourceStatus';

const loadContacts = (_, signal) => getUsers(signal);

export default function ContactListScreen({ navigation }) {
  const state = useResource(loadContacts);
  if (!state.data) return <ResourceStatus {...state} message="Loading contacts..." />;

  return (
    <FlatList
      data={state.data}
      keyExtractor={(user) => String(user.id)}
      ListEmptyComponent={<Text>No contacts found.</Text>}
      renderItem={({ item }) => (
        <ContactRow user={item} onPress={() => navigation.navigate('Details', { userId: item.id })} />
      )}
    />
  );
}