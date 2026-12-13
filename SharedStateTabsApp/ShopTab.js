
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { useCart } from './AppContext';

const products = [
  {
    id: 1,
    name: 'Classic T-shirt',
    category: 'Apparel',
    price: 250,
    emoji: '👕',
    color: '#E5F0FF',
    description: 'Soft and comfortable everyday wear',
    tag: 'POPULAR',
  },
  {
    id: 2,
    name: 'Everyday Backpack',
    category: 'Accessories',
    price: 500,
    emoji: '🎒',
    color: '#FFF0DD',
    description: 'Carry your essentials anywhere',
    tag: 'BEST VALUE',
  },
  {
    id: 3,
    name: 'Water Bottle',
    category: 'Essentials',
    price: 150,
    emoji: '🍶',
    color: '#E2F7EF',
    description: 'Stay refreshed every day',
    tag: 'ESSENTIAL',
  },
  {
    id: 4,
    name: 'Wireless Earbuds',
    category: 'Accessories',
    price: 850,
    emoji: '🎧',
    color: '#F0EAFE',
    description: 'Enjoy your favorite sounds',
    tag: 'NEW',
  },
  {
    id: 5,
    name: 'Notebook Set',
    category: 'Essentials',
    price: 120,
    emoji: '📓',
    color: '#FCE8EF',
    description: 'Organize your notes and ideas',
    tag: 'STUDY PICK',
  },
  {
    id: 6,
    name: 'Casual Cap',
    category: 'Apparel',
    price: 180,
    emoji: '🧢',
    color: '#E9F3F5',
    description: 'A simple everyday accessory',
    tag: 'CASUAL',
  },
];

const categories = [
  'All',
  'Apparel',
  'Accessories',
  'Essentials',
];

function ProductCard({ item, onAdd, loading }) {
  return (
    <View style={styles.card}>
      <View
        style={[
          styles.productArt,
          { backgroundColor: item.color },
        ]}
      >
        <Text style={styles.productEmoji}>
          {item.emoji}
        </Text>

        <Text style={styles.tag}>
          {item.tag}
        </Text>
      </View>

      <View style={styles.productInfo}>
        <Text style={styles.category}>
          {item.category.toUpperCase()}
        </Text>

        <Text style={styles.productName}>
          {item.name}
        </Text>

        <Text style={styles.description}>
          {item.description}
        </Text>

        <View style={styles.cardFooter}>
          <Text style={styles.price}>
            ₱{item.price.toLocaleString()}
          </Text>

          <Pressable
            accessibilityRole="button"
            disabled={loading}
            onPress={onAdd}
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.pressed,
              loading && styles.disabled,
            ]}
          >
            <Text style={styles.addButtonText}>
              {loading ? 'Adding...' : '+ Add'}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default function ShopTab() {
  const {
    loaded,
    savingIds,
    addToCart,
    count,
  } = useCart();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const results = useMemo(() => {
    return products.filter(product => {
      const matchesSearch =
        `${product.name} ${product.category}`
          .toLowerCase()
          .includes(search.trim().toLowerCase());

      const matchesCategory =
        category === 'All' ||
        product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>
            WELCOME TO YOUR EVERYDAY STORE
          </Text>

          <Text style={styles.heroTitle}>
            Good finds.{'\n'}Better everyday.
          </Text>

          <Text style={styles.heroSubtitle}>
            Discover simple essentials at friendly prices.
          </Text>

          <View style={styles.cartSummary}>
            <Text style={styles.cartIcon}>🛒</Text>

            <View>
              <Text style={styles.cartSummaryNumber}>
                {count} {count === 1 ? 'item' : 'items'}
              </Text>

              <Text style={styles.cartSummaryLabel}>
                in your shopping cart
              </Text>
            </View>
          </View>

          <View style={styles.heroDecoration}>
            <Text style={{ fontSize: 42 }}>✨</Text>
          </View>
        </View>

        {/* PRODUCTS */}
        <View style={styles.content}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>
                Explore products
              </Text>

              <Text style={styles.sectionSubtitle}>
                Find something useful for your day.
              </Text>
            </View>

            <Text style={styles.resultCount}>
              {results.length} items
            </Text>
          </View>

          {/* SEARCH */}
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>⌕</Text>

            <TextInput
              style={styles.search}
              placeholder="Search products..."
              placeholderTextColor="#9AA8B5"
              value={search}
              onChangeText={setSearch}
              returnKeyType="search"
            />

            {search.length > 0 && (
              <Pressable onPress={() => setSearch('')}>
                <Text style={styles.clearSearch}>✕</Text>
              </Pressable>
            )}
          </View>

          {/* CATEGORY FILTER */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          >
            {categories.map(item => (
              <Pressable
                key={item}
                onPress={() => setCategory(item)}
                style={[
                  styles.categoryChip,
                  category === item &&
                    styles.categoryChipActive,
                ]}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    category === item &&
                      styles.categoryChipTextActive,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          {/* PRODUCT LIST */}
          {!loaded ? (
            <Text style={styles.loading}>
              Loading your store...
            </Text>
          ) : (
            <FlatList
              data={results}
              scrollEnabled={false}
              keyExtractor={item => String(item.id)}
              renderItem={({ item }) => (
                <ProductCard
                  item={item}
                  loading={savingIds.includes(item.id)}
                  onAdd={() => addToCart(item)}
                />
              )}
              ListEmptyComponent={
                <View style={styles.empty}>
                  <Text style={styles.emptyEmoji}>🔎</Text>

                  <Text style={styles.emptyTitle}>
                    No products found
                  </Text>

                  <Text style={styles.emptyText}>
                    Try another keyword or category.
                  </Text>
                </View>
              }
            />
          )}

          <Text style={styles.footer}>
            Made for simple, everyday shopping.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FA',
  },

  scrollContent: {
    paddingBottom: 24,
  },

  hero: {
    backgroundColor: '#102A43',
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 27,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
  },

  eyebrow: {
    color: '#8DE0C1',
    fontSize: 10,
    letterSpacing: 1.2,
    fontWeight: '900',
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '900',
    marginTop: 13,
  },

  heroSubtitle: {
    color: '#C2D1DF',
    fontSize: 13,
    marginTop: 9,
    lineHeight: 19,
  },

  cartSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#1D405A',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    marginTop: 20,
    gap: 10,
  },

  cartIcon: {
    fontSize: 22,
  },

  cartSummaryNumber: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 14,
  },

  cartSummaryLabel: {
    color: '#B8CBD9',
    fontSize: 10,
    marginTop: 2,
  },

  heroDecoration: {
    position: 'absolute',
    right: 20,
    top: 52,
    opacity: 0.22,
  },

  content: {
    paddingHorizontal: 17,
    paddingTop: 22,
  },

  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  sectionTitle: {
    color: '#152B3C',
    fontSize: 20,
    fontWeight: '900',
  },

  sectionSubtitle: {
    color: '#8292A0',
    fontSize: 11,
    marginTop: 4,
  },

  resultCount: {
    color: '#087F5B',
    fontWeight: '800',
    fontSize: 11,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: '#E7EDF2',
    marginBottom: 13,
  },

  searchIcon: {
    color: '#8292A0',
    fontSize: 24,
    marginRight: 8,
  },

  search: {
    flex: 1,
    paddingVertical: 13,
    color: '#152B3C',
    fontSize: 13,
  },

  clearSearch: {
    color: '#8292A0',
    fontSize: 16,
    padding: 5,
  },

  categoryList: {
    gap: 8,
    paddingBottom: 16,
  },

  categoryChip: {
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#E8EEF3',
  },

  categoryChipActive: {
    backgroundColor: '#087F5B',
  },

  categoryChipText: {
    color: '#637587',
    fontSize: 11,
    fontWeight: '800',
  },

  categoryChipTextActive: {
    color: '#FFFFFF',
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 11,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EAF0F4',
    elevation: 2,
  },

  productArt: {
    width: 105,
    minHeight: 126,
    borderRadius: 13,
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
    fontSize: 7,
    fontWeight: '900',
    color: '#526779',
  },

  productInfo: {
    flex: 1,
    paddingLeft: 13,
    justifyContent: 'center',
  },

  category: {
    color: '#91A0AC',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
  },

  productName: {
    color: '#172F42',
    fontSize: 15,
    fontWeight: '900',
    marginTop: 5,
  },

  description: {
    color: '#8A99A5',
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },

  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  price: {
    color: '#087F5B',
    fontSize: 16,
    fontWeight: '900',
  },

  addButton: {
    backgroundColor: '#087F5B',
    borderRadius: 9,
    paddingVertical: 8,
    paddingHorizontal: 13,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },

  pressed: {
    opacity: 0.75,
  },

  disabled: {
    opacity: 0.55,
  },

  loading: {
    textAlign: 'center',
    color: '#8292A0',
    padding: 28,
  },

  empty: {
    alignItems: 'center',
    paddingVertical: 35,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
  },

  emptyEmoji: {
    fontSize: 32,
  },

  emptyTitle: {
    color: '#172F42',
    fontWeight: '900',
    marginTop: 9,
  },

  emptyText: {
    color: '#8A99A5',
    fontSize: 11,
    marginTop: 4,
  },

  footer: {
    textAlign: 'center',
    color: '#A0ACB7',
    fontSize: 10,
    marginTop: 12,
    marginBottom: 10,
  },
});
