import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';
import { useCart } from './AppContext';

export default function CartTab() {
  const { cart, total, changeQty, removeFromCart, clearCart } = useCart();
  const [ordered, setOrdered] = useState(false);

  const checkout = () => {
    Alert.alert(
      'Confirm Order',
      `Your total is ₱${total.toLocaleString()}. Would you like to place your order?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Place Order',
          onPress: () => {
            clearCart();
            setOrdered(true);
          },
        },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.productIcon}>
        <Text style={styles.emoji}>{item.emoji}</Text>
      </View>

      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.unitPrice}>
          ₱{item.price.toLocaleString()} each
        </Text>

        <View style={styles.quantityRow}>
          <Pressable
            onPress={() => changeQty(item.id, -1)}
            style={styles.quantityButton}
          >
            <Text style={styles.quantityButtonText}>−</Text>
          </Pressable>

          <Text style={styles.quantity}>{item.qty}</Text>

          <Pressable
            onPress={() => changeQty(item.id, 1)}
            style={styles.quantityButton}
          >
            <Text style={styles.quantityButtonText}>+</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.rightSide}>
        <Text style={styles.itemTotal}>
          ₱{(item.price * item.qty).toLocaleString()}
        </Text>

        <Pressable onPress={() => removeFromCart(item.id)}>
          <Text style={styles.remove}>Remove</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Shopping Cart</Text>
        <Text style={styles.headerSubtitle}>
          Review your selected products
        </Text>
      </View>

      {cart.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIcon}>
            <Text style={styles.emptyEmoji}>
              {ordered ? '🎉' : '🛒'}
            </Text>
          </View>

          <Text style={styles.emptyTitle}>
            {ordered ? 'Order Placed!' : 'Your cart is empty'}
          </Text>

          <Text style={styles.emptyText}>
            {ordered
              ? 'Thank you for shopping with Nova Market.'
              : 'You have not added any products yet. Explore our shop and find something you like.'}
          </Text>

          {ordered && (
            <Text style={styles.successText}>Thank you for your purchase!</Text>
          )}
        </View>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.list}
          />

          <View style={styles.summary}>
            <Text style={styles.summaryTitle}>Order Summary</Text>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>
                ₱{total.toLocaleString()}
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              <Text style={styles.free}>FREE</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>
                ₱{total.toLocaleString()}
              </Text>
            </View>

            <Pressable
              onPress={checkout}
              style={({ pressed }) => [
                styles.checkoutButton,
                pressed && { opacity: 0.8 },
              ]}
            >
              <Text style={styles.checkoutText}>Place Order  →</Text>
            </Pressable>
          </View>
        </>
      )}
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
    paddingTop: 22,
    paddingBottom: 27,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
  },
  headerSubtitle: {
    color: '#AEBACA',
    fontSize: 12,
    marginTop: 7,
  },
  list: {
    padding: 17,
    paddingBottom: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EDF0F4',
  },
  productIcon: {
    width: 68,
    height: 75,
    borderRadius: 13,
    backgroundColor: '#E8F2EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 30,
  },
  details: {
    flex: 1,
    paddingLeft: 12,
  },
  name: {
    color: '#172337',
    fontSize: 14,
    fontWeight: '900',
  },
  unitPrice: {
    color: '#8994A3',
    fontSize: 11,
    marginTop: 5,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  quantityButton: {
    width: 27,
    height: 27,
    borderRadius: 8,
    backgroundColor: '#E9F4F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: {
    color: '#168568',
    fontSize: 17,
    fontWeight: '900',
  },
  quantity: {
    color: '#172337',
    fontSize: 13,
    fontWeight: '900',
    marginHorizontal: 12,
  },
  rightSide: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
    paddingVertical: 4,
  },
  itemTotal: {
    color: '#168568',
    fontSize: 14,
    fontWeight: '900',
  },
  remove: {
    color: '#DC6262',
    fontSize: 10,
    fontWeight: '800',
  },
  summary: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderTopLeftRadius: 23,
    borderTopRightRadius: 23,
    borderWidth: 1,
    borderColor: '#EDF0F4',
  },
  summaryTitle: {
    color: '#172337',
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  summaryLabel: {
    color: '#8994A3',
    fontSize: 13,
  },
  summaryValue: {
    color: '#172337',
    fontSize: 13,
    fontWeight: '700',
  },
  free: {
    color: '#168568',
    fontSize: 12,
    fontWeight: '900',
  },
  divider: {
    height: 1,
    backgroundColor: '#EDF0F4',
    marginVertical: 5,
  },
  totalLabel: {
    color: '#172337',
    fontSize: 16,
    fontWeight: '900',
  },
  totalValue: {
    color: '#168568',
    fontSize: 19,
    fontWeight: '900',
  },
  checkoutButton: {
    backgroundColor: '#168568',
    padding: 16,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 10,
  },
  checkoutText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 35,
  },
  emptyIcon: {
    width: 105,
    height: 105,
    borderRadius: 30,
    backgroundColor: '#E4F2ED',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  emptyEmoji: {
    fontSize: 45,
  },
  emptyTitle: {
    color: '#172337',
    fontSize: 21,
    fontWeight: '900',
  },
  emptyText: {
    color: '#8994A3',
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 9,
  },
  successText: {
    color: '#168568',
    fontWeight: '800',
    marginTop: 15,
  },
});
