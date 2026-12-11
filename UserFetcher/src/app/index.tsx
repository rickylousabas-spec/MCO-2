import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator, Linking, Modal, Platform, Pressable, RefreshControl,
  SectionList, Share, StyleSheet, Text, TextInput, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, MaxContentWidth } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: { street: string; suite: string; city: string };
  company: { name: string; catchPhrase: string };
};

const ACCENT = '#4F46E5';
const AVATAR_COLORS = ['#4F46E5', '#0F766E', '#BE185D', '#B45309', '#0369A1'];

async function getUsers(): Promise<User[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!response.ok) throw new Error(`Server error (${response.status})`);
  return response.json();
}

// "Mrs. Dennis Schulist" -> "DS"
const initials = (name: string) => {
  const parts = name.replace(/^(Mr|Mrs|Ms|Dr)\.\s*/, '').split(' ');
  return (parts[0][0] + (parts[1]?.[0] ?? '')).toUpperCase();
};

const open = (url: string) => Linking.openURL(url).catch(() => {});

function Avatar({ user, size = 46 }: { user: User; size?: number }) {
  return (
    <View
      style={[styles.avatar, {
        width: size, height: size, borderRadius: size / 3,
        backgroundColor: AVATAR_COLORS[user.id % AVATAR_COLORS.length],
      }]}>
      <Text style={[styles.avatarText, { fontSize: size * 0.36 }]}>{initials(user.name)}</Text>
    </View>
  );
}

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [ascending, setAscending] = useState(true);
  const [selected, setSelected] = useState<User | null>(null);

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

  const toggleFavorite = (id: number) =>
    setFavorites((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  const search = query.trim().toLowerCase();
  const results = users
    .filter((u) => !onlyFavorites || favorites.includes(u.id))
    .filter((u) =>
      [u.name, u.email, u.address.city, u.company.name].some((v) => v.toLowerCase().includes(search))
    )
    .sort((a, b) => a.name.localeCompare(b.name) * (ascending ? 1 : -1));

  // Group by first letter, like a phone's contact list
  const sections: { title: string; data: User[] }[] = [];
  for (const user of results) {
    const letter = initials(user.name)[0];
    const last = sections[sections.length - 1];
    if (last?.title === letter) last.data.push(user);
    else sections.push({ title: letter, data: [user] });
  }

  const text = { color: theme.text };
  const muted = { color: theme.textSecondary };
  const card = { backgroundColor: theme.backgroundElement };
  const screen = { backgroundColor: theme.background };

  const chip = (label: string, active: boolean, onPress: () => void) => (
    <Pressable onPress={onPress} style={[styles.chip, card, active && styles.chipActive]}>
      <Text style={[styles.bold, active ? styles.white : text]}>{label}</Text>
    </Pressable>
  );

  const star = (id: number) => (
    <Pressable
      onPress={() => toggleFavorite(id)}
      hitSlop={12}
      accessibilityLabel={favorites.includes(id) ? 'Remove from favorites' : 'Add to favorites'}>
      <Text style={[styles.star, favorites.includes(id) ? styles.starOn : muted]}>
        {favorites.includes(id) ? '★' : '☆'}
      </Text>
    </Pressable>
  );

  if (loading) {
    return (
      <View style={[styles.center, screen]}>
        <ActivityIndicator size="large" color={ACCENT} />
        <Text style={muted}>Loading users...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.flex, screen]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 80 : 16) }]}>
        <View style={styles.wrap}>
          <Text style={styles.title}>People</Text>
          <Text style={styles.subtitle}>
            {users.length} users, {favorites.length} favorites
          </Text>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search name, email, city, company"
            placeholderTextColor="#6B7280"
            autoCapitalize="none"
            autoCorrect={false}
            clearButtonMode="while-editing"
            style={styles.input}
          />
        </View>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => String(item.id)}
        extraData={favorites}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              load();
            }}
          />
        }
        contentContainerStyle={[styles.wrap, { paddingBottom: insets.bottom + BottomTabInset + 16 }]}
        ListHeaderComponent={
          <View>
            <View style={styles.chips}>
              {chip('All', !onlyFavorites, () => setOnlyFavorites(false))}
              {chip('Favorites', onlyFavorites, () => setOnlyFavorites(true))}
              {chip(ascending ? 'Sort: A–Z' : 'Sort: Z–A', false, () => setAscending(!ascending))}
            </View>
            {error !== '' && (
              <Pressable
                onPress={() => {
                  setLoading(true);
                  load();
                }}
                style={styles.error}>
                <Text style={styles.errorText}>{error} Tap to retry.</Text>
              </Pressable>
            )}
          </View>
        }
        ListEmptyComponent={
          error ? null : (
            <Text style={[styles.empty, muted]}>
              {onlyFavorites && !search ? 'Tap ☆ on a user to save them here.' : 'No users found.'}
            </Text>
          )
        }
        renderSectionHeader={({ section }) => (
          <Text style={[styles.letter, screen]}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => setSelected(item)}
            style={({ pressed }) => [styles.card, card, pressed && styles.pressed]}>
            <Avatar user={item} />
            <View style={styles.flex}>
              <Text style={[styles.name, text]}>{item.name}</Text>
              <Text style={muted} numberOfLines={1}>{item.company.name}</Text>
              <Text style={muted} numberOfLines={1}>{item.address.city}</Text>
            </View>
            {star(item.id)}
          </Pressable>
        )}
      />

      <Modal
        visible={selected !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setSelected(null)}>
        <View style={styles.backdrop}>
          <Pressable style={styles.flex} onPress={() => setSelected(null)} accessibilityLabel="Close" />
          {selected && (
            <View style={[styles.sheet, screen, { paddingBottom: insets.bottom + 20 }]}>
              <View style={styles.row}>
                <Avatar user={selected} size={64} />
                <View style={styles.flex}>
                  <Text style={[styles.sheetName, text]}>{selected.name}</Text>
                  <Text style={muted}>@{selected.username}</Text>
                </View>
                {star(selected.id)}
              </View>

              <View style={styles.actions}>
                {[
                  ['Call', () => open(`tel:${selected.phone.split(' x')[0]}`)],
                  ['Email', () => open(`mailto:${selected.email}`)],
                  ['Website', () => open(`https://${selected.website}`)],
                  ['Share', () => Share.share({
                    message: `${selected.name}\n${selected.email}\n${selected.phone}`,
                  }).catch(() => {})],
                ].map(([label, onPress]) => (
                  <Pressable key={label as string} onPress={onPress as () => void} style={styles.action}>
                    <Text style={[styles.bold, styles.white]}>{label as string}</Text>
                  </Pressable>
                ))}
              </View>

              <View style={[styles.details, card]}>
                {[
                  ['Email', selected.email],
                  ['Phone', selected.phone],
                  ['Address', `${selected.address.suite}, ${selected.address.street}, ${selected.address.city}`],
                  ['Company', `${selected.company.name}\n${selected.company.catchPhrase}`],
                ].map(([label, value]) => (
                  <View key={label}>
                    <Text style={[styles.small, muted]}>{label}</Text>
                    <Text style={text} selectable>{value}</Text>
                  </View>
                ))}
              </View>

              <Pressable onPress={() => setSelected(null)} style={styles.close}>
                <Text style={[styles.bold, muted]}>Close</Text>
              </Pressable>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  wrap: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', paddingHorizontal: 20 },
  header: { backgroundColor: ACCENT, paddingBottom: 20, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  title: { color: '#fff', fontSize: 34, fontWeight: '800' },
  subtitle: { color: '#E0E7FF', marginBottom: 14 },
  input: { backgroundColor: '#fff', color: '#111827', borderRadius: 14, padding: 13, fontSize: 16 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  chip: { borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8 },
  chipActive: { backgroundColor: ACCENT },
  bold: { fontWeight: '600' },
  white: { color: '#fff' },
  letter: { color: '#6366F1', fontSize: 15, fontWeight: '800', paddingVertical: 8 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 16, padding: 14, marginBottom: 8 },
  pressed: { opacity: 0.7 },
  avatar: { alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: '700' },
  name: { fontSize: 16, fontWeight: '700' },
  star: { fontSize: 26 },
  starOn: { color: '#F59E0B' },
  error: { backgroundColor: '#FDE8E8', borderRadius: 10, padding: 12, marginTop: 12 },
  errorText: { color: '#9B1C1C' },
  empty: { textAlign: 'center', marginTop: 32 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)' },
  sheet: {
    width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', padding: 20, gap: 16,
    borderTopLeftRadius: 28, borderTopRightRadius: 28,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  sheetName: { fontSize: 22, fontWeight: '800' },
  actions: { flexDirection: 'row', gap: 8 },
  action: { flex: 1, backgroundColor: ACCENT, borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  details: { borderRadius: 16, padding: 16, gap: 12 },
  small: { fontSize: 12 },
  close: { alignItems: 'center', padding: 8 },
});
