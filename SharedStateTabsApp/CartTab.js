
import React from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';
import { useCart } from './AppContext';

export default function CartTab() {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Shopping Cart</Text>

      {cart.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty.</Text>
      ) : (
        <FlatList
          data={cart}
          keyExtractor={(item, index) => `${item.id}-${index}`}
          renderItem={({ item, index }) => (
            <View style={styles.card}>
              <View style={styles.itemInfo}>
                <Text style={styles.name}>{item.name}</Text>
                <Text>₱{item.price}</Text>
              </View>
              <Button
                title="Remove"
                color="#dc2626"
                onPress={() => removeFromCart(index)}
              />
            </View>
          )}
        />
      )}

      <Text style={styles.total}>Total: ₱{total}</Text>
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
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 20,
  },
  empty: {
    fontSize: 16,
    color: '#64748b',
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
  },
  itemInfo: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: '#0f172a',
  },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1d4ed8',
    marginTop: 15,
  },
});
