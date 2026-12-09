import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useCart } from './AppContext';

const products = [
  { id: 1, name: 'T-shirt', price: 250 },
  { id: 2, name: 'Backpack', price: 500 },
  { id: 3, name: 'Water Bottle', price: 150 },
];

export default function ShopTab() {
  const { cart, saving, addToCart } = useCart();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Simple Shop</Text>

      <Text style={styles.subtitle}>
        Items in your cart: {cart.length}
      </Text>

      <Text style={styles.productCount}>
        {products.length} products available
      </Text>

      {products.map((product) => (
        <View key={product.id} style={styles.card}>
          <View style={styles.productInfo}>
            <Text style={styles.name}>{product.name}</Text>
            <Text>₱{product.price}</Text>
          </View>

          <Button
            title="Add to Cart"
            onPress={() => addToCart(product)}
            disabled={saving}
          />
        </View>
      ))}

      {saving && (
        <Text style={styles.status}>Saving...</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748b',
    marginBottom: 8,
  },
  productCount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563eb',
    marginBottom: 16,
  },
  card: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
  },
  productInfo: {
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
  },
  status: {
    marginTop: 15,
    color: '#2563eb',
    fontWeight: 'bold',
  },
});
