import React, { useMemo, useState } from 'react';
import {
  View, Text, TextInput, FlatList,
  Pressable, StyleSheet
} from 'react-native';
import { useCart } from './AppContext';

const products = [
  { id: 1, name: 'T-shirt', category: 'Apparel', price: 250, emoji: '👕', color: '#E8F1FF', description: 'Everyday comfort' },
  { id: 2, name: 'Backpack', category: 'Accessories', price: 500, emoji: '🎒', color: '#FCEEDC', description: 'Ready for your day' },
  { id: 3, name: 'Water Bottle', category: 'Essentials', price: 150, emoji: '🍶', color: '#E4F5EF', description: 'Stay refreshed' },
];

function ProductCard({ item, onAdd, disabled }) {
  return (
    <View style={styles.card}>
      <View style={[styles.art, { backgroundColor: item.color }]}>
        <Text style={styles.emoji}>{item.emoji}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.category}>{item.category.toUpperCase()}</Text>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <View style={styles.bottom}>
          <Text style={styles.price}>₱{item.price}</Text>
          <Pressable
            disabled={disabled}
            onPress={onAdd}
            style={styles.addButton}
          >
            <Text style={styles.addText}>+ Add</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default function ShopTab() {
  const { loaded, savingId, addToCart, count } = useCart();
  const [search, setSearch] = useState('');

  const results = useMemo(
    () => products.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    ),
    [search]
  );

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>YOUR EVERYDAY STORE</Text>
        <Text style={styles.heading}>
          Find your{'\n'}everyday essentials.
        </Text>
        <Text style={styles.subtitle}>Simple picks. Great value.</Text>
        <Text style={styles.cartPill}>
          🛒 {count} items in your cart
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Featured products</Text>
        <TextInput
          style={styles.search}
          placeholder="Search products..."
          value={search}
          onChangeText={setSearch}
        />

        {!loaded ? (
          <Text>Loading...</Text>
        ) : (
          <FlatList
            data={results}
            keyExtractor={item => String(item.id)}
            renderItem={({ item }) => (
              <ProductCard
                item={item}
                onAdd={() => addToCart(item)}
                disabled={savingId !== null}
              />
            )}
            ListEmptyComponent={
              <Text style={styles.empty}>No products found.</Text>
            }
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F7F8' },
  hero: {
    backgroundColor: '#101B2D',
    padding: 22,
    paddingBottom: 26,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
  },
  eyebrow: { color: '#8DD3BD', fontWeight: '800', fontSize: 11 },
  heading: { color: 'white', fontSize: 29, fontWeight: '900', marginTop: 12 },
  subtitle: { color: '#B8C5D4', marginTop: 8 },
  cartPill: {
    color: '#D9F5EA',
    backgroundColor: '#26394A',
    padding: 10,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginTop: 16,
  },
  content: { flex: 1, padding: 18 },
  sectionTitle: { fontSize: 19, fontWeight: '900', marginBottom: 12, color: '#172536' },
  search: {
    backgroundColor: 'white',
    borderRadius: 13,
    padding: 13,
    marginBottom: 14,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 17,
    marginBottom: 12,
  },
  art: {
    width: 95,
    minHeight: 110,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 42 },
  details: { flex: 1, paddingLeft: 13, justifyContent: 'center' },
  category: { fontSize: 9, color: '#82909D', fontWeight: '800' },
  name: { fontSize: 17, color: '#172536', fontWeight: '800', marginTop: 4 },
  description: { color: '#8A96A3', fontSize: 11, marginTop: 3 },
  bottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  price: { fontSize: 17, color: '#176B5B', fontWeight: '900' },
  addButton: { backgroundColor: '#176B5B', padding: 9, borderRadius: 9 },
  addText: { color: 'white', fontWeight: '800' },
  empty: { textAlign: 'center', marginTop: 30, color: '#82909D' },
});
