import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Linking,
  Platform,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  address: { city: string };
  company: { name: string };
};

async function getUsers(): Promise<User[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  // fetch() does not throw on 404/500, so check it ourselves
  if (!response.ok) throw new Error(`Server error (${response.status})`);
  return response.json();
}

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<number | null>(null);

  const load = useCallback(
    () =>
      getUsers()
        .then((data) => {
          setUsers(data);
          setError('');
        })
        .catch(() => setError('Could not load users. Check your connection.'))
        .finally(() => {
          setLoading(false);
          setRefreshing(false);
        }),
    []
  );

  useEffect(() => {
    load();
  }, [load]);

  const refresh = () => {
    setRefreshing(true);
    load();
  };

  const retry = () => {
    setLoading(true);
    load();
  };

  const search = query.trim().toLowerCase();
  const results = users.filter((u) =>
    [u.name, u.email, u.address.city].some((v) => v.toLowerCase().includes(search))
  );

  const text = { color: theme.text };
  const muted = { color: theme.textSecondary };
  const card = { backgroundColor: theme.backgroundElement };

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" />
        <Text style={muted}>Loading users...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <FlatList
        data={results}
        keyExtractor={(item) => item.id.toString()}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + (Platform.OS === 'web' ? 80 : Spacing.three),
            paddingBottom: insets.bottom + BottomTabInset + Spacing.three,
          },
        ]}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.title, text]}>User List</Text>
            <Text style={muted}>
              {results.length} of {users.length} users
            </Text>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search name, email, or city"
              placeholderTextColor={theme.textSecondary}
              autoCapitalize="none"
              autoCorrect={false}
              clearButtonMode="while-editing"
              style={[styles.input, card, text]}
            />
            {error !== '' && (
              <Pressable onPress={retry} style={styles.error}>
                <Text style={styles.errorText}>{error} Tap to retry.</Text>
              </Pressable>
            )}
          </View>
        }
        ListEmptyComponent={
          error ? undefined : <Text style={[styles.empty, muted]}>No users found.</Text>
        }
        renderItem={({ item }) => {
          const open = openId === item.id;
          return (
            <Pressable
              onPress={() => setOpenId(open ? null : item.id)}
              style={({ pressed }) => [styles.card, card, pressed && styles.pressed]}>
              <View style={styles.row}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
                </View>
                <View style={styles.info}>
                  <Text style={[styles.name, text]}>{item.name}</Text>
                  <Text style={muted}>{item.email}</Text>
                  <Text style={muted}>{item.address.city}</Text>
                </View>
              </View>
              {open && (
                <View style={styles.details}>
                  <Text style={text}>Company: {item.company.name}</Text>
                  <Text style={text}>Phone: {item.phone}</Text>
                  <Text style={text}>Website: {item.website}</Text>
                  <Pressable onPress={() => Linking.openURL(`mailto:${item.email}`)}>
                    <Text style={styles.link}>Send email</Text>
                  </Pressable>
                </View>
              )}
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: 20,
  },
  header: { gap: 8, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold' },
  input: { borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
  error: { backgroundColor: '#fde8e8', borderRadius: 8, padding: 12 },
  errorText: { color: '#9b1c1c' },
  empty: { textAlign: 'center', marginTop: 24 },
  card: { borderRadius: 12, padding: 14, marginBottom: 10 },
  pressed: { opacity: 0.7 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#208AEF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#ffffff', fontSize: 18, fontWeight: 'bold' },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: '600' },
  details: { marginTop: 12, gap: 4 },
  link: { color: '#208AEF', fontWeight: '600', marginTop: 8 },
});
