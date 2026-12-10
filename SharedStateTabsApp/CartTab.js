import React, { useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useCart } from './AppContext';

function SmallButton({ label, onPress, danger }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.small}>
      <Text style={[styles.smallText, danger && styles.danger]}>{label}</Text>
    </Pressable>
  );
}

export default function CartTab() {
  const { cart, total, changeQty, removeFromCart, clearCart } = useCart();
  const [ordered, setOrdered] = useState(false);

  const checkout = () => {
    clearCart();
    setOrdered(true);
  };

  // Hide the order message once the cart has items again.
  if (ordered && cart.length > 0) setOrdered(false);

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(item) => String(item.id)}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {ordered ? 'Order placed. Salamat!' : 'Your cart is empty. Add items in the Shop tab.'}
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.emoji} {item.name}</Text>
            <Text style={styles.price}>
              ₱{item.price} × {item.qty} = ₱{(item.price * item.qty).toLocaleString()}
            </Text>
            <View style={styles.row}>
              <SmallButton label="−" onPress={() => changeQty(item.id, -1)} />
              <Text style={styles.qty}>{item.qty}</Text>
              <SmallButton label="+" onPress={() => changeQty(item.id, 1)} />
              <View style={styles.spacer} />
              <SmallButton label="Remove" danger onPress={() => removeFromCart(item.id)} />
            </View>
          </View>
        )}
      />
      {cart.length > 0 && (
        <View>
          <Text style={styles.total}>Total: ₱{total.toLocaleString()}</Text>
          <Pressable accessibilityRole="button" onPress={checkout} style={styles.checkout}>
            <Text style={styles.checkoutText}>Place order</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  card: {
    padding: 14, marginBottom: 12, backgroundColor: '#fff',
    borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 12,
  },
  name: { fontSize: 17, fontWeight: '600', color: '#0f172a' },
  price: { color: '#475569', marginVertical: 6 },
  row: { flexDirection: 'row', alignItems: 'center' },
  small: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 8, paddingVertical: 8, paddingHorizontal: 14 },
  smallText: { color: '#0f172a', fontWeight: '600' },
  danger: { color: '#dc2626' },
  qty: { minWidth: 36, textAlign: 'center', fontWeight: '600' },
  spacer: { flex: 1 },
  empty: { color: '#64748b', textAlign: 'center', marginTop: 24 },
  total: { fontSize: 20, fontWeight: 'bold', color: '#1d4ed8', marginVertical: 12 },
  checkout: { backgroundColor: '#2563eb', borderRadius: 10, padding: 14, alignItems: 'center' },
  checkoutText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
