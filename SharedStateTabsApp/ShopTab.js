import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, Pressable, StyleSheet } from 'react-native';
import { useCart } from './AppContext';

const products = [
  { id: 1, name: 'T-shirt', price: 250, emoji: '👕' },
  { id: 2, name: 'Backpack', price: 500, emoji: '🎒' },
  { id: 3, name: 'Water Bottle', price: 150, emoji: '🍶' },
];

export default function ShopTab() {
  const { loaded, savingId, addToCart } = useCart();
  const [search, setSearch] = useState('');

  const results = products.filter((p) =>
    p.name.toLowerCase().includes(search.trim().toLowerCase())
  );
  const busy = !loaded || savingId !== null;

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search products"
        placeholderTextColor="#64748b"
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={results}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text style={styles.empty}>No products match your search.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>₱{item.price.toLocaleString()}</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              disabled={busy}
              onPress={() => addToCart(item)}
              style={[styles.button, busy && styles.disabled]}
            >
              <Text style={styles.buttonText}>
                {savingId === item.id ? 'Adding…' : 'Add to cart'}
              </Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  search: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#cbd5e1',
    borderRadius: 10, padding: 12, marginBottom: 16, color: '#0f172a',
  },
  card: {
    flexDirection: 'row', alignItems: 'center', padding: 14, marginBottom: 12,
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 12,
  },
  emoji: { fontSize: 32, marginRight: 12 },
  info: { flex: 1 },
  name: { fontSize: 17, fontWeight: '600', color: '#0f172a' },
  price: { color: '#475569', marginTop: 2 },
  button: { backgroundColor: '#2563eb', borderRadius: 8, paddingVertical: 10, paddingHorizontal: 14 },
  disabled: { opacity: 0.5 },
  buttonText: { color: '#fff', fontWeight: '600' },
  empty: { color: '#64748b', textAlign: 'center', marginTop: 24 },
});
