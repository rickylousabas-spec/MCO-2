import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useCart } from './AppContext';

const products = [
  { id: 1, name: 'Classic T-shirt', category: 'Apparel', price: 250, emoji: '👕', description: 'Comfortable everyday wear', color: '#E8EEFF' },
  { id: 2, name: 'Travel Backpack', category: 'Accessories', price: 500, emoji: '🎒', description: 'Carry your essentials', color: '#FFF0DF' },
  { id: 3, name: 'Water Bottle', category: 'Essentials', price: 150, emoji: '🍶', description: 'Stay fresh and hydrated', color: '#E1F5ED' },
  { id: 4, name: 'Wireless Earbuds', category: 'Electronics', price: 850, emoji: '🎧', description: 'Enjoy your favorite music', color: '#F1E8FF' },
  { id: 5, name: 'Notebook Set', category: 'Essentials', price: 120, emoji: '📒', description: 'For notes and ideas', color: '#FFF1E8' },
  { id: 6, name: 'Classic Cap', category: 'Apparel', price: 180, emoji: '🧢', description: 'Simple everyday style', color: '#E7F0F7' },
];

const categories = ['All', 'Apparel', 'Accessories', 'Essentials', 'Electronics'];

function ProductCard({ item, onAdd, disabled }) {
  return (
    <View style={styles.card}>
      <View style={[styles.productImage, { backgroundColor: item.color }]}>
        <Text style={styles.productEmoji}>{item.emoji}</Text>
        <View style={styles.tag}>
          <Text style={styles.tagText}>POPULAR</Text>
        </View>
      </View>

      <View style={styles.productInfo}>
        <Text style={styles.category}>{item.category.toUpperCase()}</Text>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>

        <View style={styles.productFooter}>
          <Text style={styles.price}>₱{item.price.toLocaleString()}</Text>

          <Pressable
            onPress={onAdd}
            disabled={disabled}
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.pressed,
              disabled && styles.disabledButton,
            ]}
          >
            <Text style={styles.addButtonText}>
              {disabled ? 'Adding...' : '+ Add'}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default function ShopTab() {
  const { loaded, savingId, addToCart, count } = useCart();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const results = useMemo(() => {
    return products.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#101827" />

      <View style={styles.header}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.brand}>NOVA MARKET</Text>
            <Text style={styles.greeting}>Welcome back!</Text>
          </View>

          <View style={styles.cartCircle}>
            <Text style={styles.cartIcon}>🛒</Text>
            <View style={styles.cartBadge}>
              <Text style={styles.badgeText}>{count}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.heroTitle}>
          Discover your{'\n'}everyday essentials.
        </Text>
        <Text style={styles.heroSubtitle}>
          Quality finds. Great prices. Easy shopping.
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Explore products</Text>
            <Text style={styles.sectionSubtitle}>Find something you love</Text>
          </View>
          <Text style={styles.itemCount}>{results.length} items</Text>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            placeholderTextColor="#9CA3AF"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')}>
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>

        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item}
          style={styles.categoryList}
          renderItem={({ item }) => {
            const active = selectedCategory === item;

            return (
              <Pressable
                onPress={() => setSelectedCategory(item)}
                style={[styles.categoryButton, active && styles.activeCategory]}
              >
                <Text style={[styles.categoryButtonText, active && styles.activeCategoryText]}>
                  {item}
                </Text>
              </Pressable>
            );
          }}
        />

        {!loaded ? (
          <Text style={styles.loading}>Loading products...</Text>
        ) : (
          <FlatList
            data={results}
            keyExtractor={(item) => String(item.id)}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.productList}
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
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#101827',
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 30,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    color: '#70D6B3',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2,
  },
  greeting: {
    color: '#D5DCE7',
    fontSize: 13,
    marginTop: 5,
  },
  cartCircle: {
    backgroundColor: '#263449',
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartIcon: {
    fontSize: 21,
  },
  cartBadge: {
    position: 'absolute',
    right: -5,
    top: -5,
    backgroundColor: '#31B98B',
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 29,
    lineHeight: 36,
    fontWeight: '900',
    marginTop: 28,
  },
  heroSubtitle: {
    color: '#AEBACA',
    fontSize: 13,
    marginTop: 10,
  },
  content: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 22,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: '#172337',
    fontSize: 20,
    fontWeight: '900',
  },
  sectionSubtitle: {
    color: '#8994A3',
    fontSize: 12,
    marginTop: 4,
  },
  itemCount: {
    color: '#168568',
    fontWeight: '800',
    fontSize: 12,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingHorizontal: 14,
    height: 50,
    marginTop: 18,
    borderWidth: 1,
    borderColor: '#E9EDF2',
  },
  searchIcon: {
    fontSize: 25,
    color: '#82909E',
    marginRight: 9,
  },
  searchInput: {
    flex: 1,
    color: '#172337',
    fontSize: 14,
  },
  clearText: {
    color: '#82909E',
    padding: 5,
  },
  categoryList: {
    maxHeight: 48,
    marginTop: 15,
  },
  categoryButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 12,
    marginRight: 9,
    borderWidth: 1,
    borderColor: '#E9EDF2',
  },
  activeCategory: {
    backgroundColor: '#168568',
    borderColor: '#168568',
  },
  categoryButtonText: {
    color: '#647184',
    fontWeight: '700',
    fontSize: 12,
  },
  activeCategoryText: {
    color: '#FFFFFF',
  },
  productList: {
    paddingTop: 15,
    paddingBottom: 25,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 11,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#EDF0F4',
  },
  productImage: {
    width: 112,
    height: 120,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  productEmoji: {
    fontSize: 43,
  },
  tag: {
    position: 'absolute',
    bottom: 8,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 7,
  },
  tagText: {
    fontSize: 8,
    color: '#168568',
    fontWeight: '900',
  },
  productInfo: {
    flex: 1,
    paddingLeft: 13,
    justifyContent: 'center',
  },
  category: {
    color: '#168568',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  productName: {
    color: '#172337',
    fontSize: 16,
    fontWeight: '900',
    marginTop: 5,
  },
  description: {
    color: '#8994A3',
    fontSize: 10,
    marginTop: 4,
  },
  productFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 13,
  },
  price: {
    color: '#168568',
    fontSize: 17,
    fontWeight: '900',
  },
  addButton: {
    backgroundColor: '#168568',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 10,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },
  pressed: {
    opacity: 0.7,
  },
  disabledButton: {
    opacity: 0.5,
  },
  loading: {
    textAlign: 'center',
    marginTop: 30,
    color: '#8994A3',
  },
  empty: {
    textAlign: 'center',
    marginTop: 35,
    color: '#8994A3',
  },
});
