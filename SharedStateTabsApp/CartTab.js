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

function QuantityButton({ label, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.quantityButton,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.quantityButtonText}>
        {label}
      </Text>
    </Pressable>
  );
}

export default function CartTab() {
  const {
    cart,
    total,
    count,
    loaded,
    changeQty,
    removeFromCart,
    clearCart,
  } = useCart();

  const [orderPlaced, setOrderPlaced] = useState(false);

  const checkout = () => {
    if (cart.length === 0) return;

    Alert.alert(
      'Confirm your order',
      `Place your order with ${count} items for ₱${total.toLocaleString()}?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Place order',
          onPress: () => {
            clearCart();
            setOrderPlaced(true);
          },
        },
      ]
    );
  };

  if (!loaded) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>
          Loading your cart...
        </Text>
      </View>
    );
  }

  if (cart.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyCircle}>
          <Text style={styles.emptyIcon}>
            {orderPlaced ? '🎉' : '🛒'}
          </Text>
        </View>

        <Text style={styles.emptyTitle}>
          {orderPlaced
            ? 'Order confirmed!'
            : 'Your cart is empty'}
        </Text>

        <Text style={styles.emptyText}>
          {orderPlaced
            ? 'Thank you for shopping with us. Your order has been placed.'
            : 'Explore the shop and find your everyday essentials.'}
        </Text>

        <Pressable
          onPress={() => setOrderPlaced(false)}
          style={styles.shopButton}
        >
          <Text style={styles.shopButtonText}>
            Continue shopping
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.intro}>
        <Text style={styles.heading}>
          Your items
        </Text>

        <Text style={styles.subheading}>
          {count} {count === 1 ? 'product' : 'products'} ready for checkout
        </Text>
      </View>

      {/* CART ITEMS */}
      <FlatList
        data={cart}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <View
              style={[
                styles.art,
                {
                  backgroundColor:
                    item.color || '#EAF2F6',
                },
              ]}
            >
              <Text style={styles.emoji}>
                {item.emoji}
              </Text>
            </View>

            <View style={styles.details}>
              <Text style={styles.name}>
                {item.name}
              </Text>

              <Text style={styles.unitPrice}>
                ₱{item.price.toLocaleString()} each
              </Text>

              <View style={styles.itemBottom}>
                <View style={styles.quantityControl}>
                  <QuantityButton
                    label="−"
                    onPress={() =>
                      changeQty(item.id, -1)
                    }
                  />

                  <Text style={styles.qty}>
                    {item.qty}
                  </Text>

                  <QuantityButton
                    label="+"
                    onPress={() =>
                      changeQty(item.id, 1)
                    }
                  />
                </View>

                <Text style={styles.lineTotal}>
                  ₱{(
                    item.price * item.qty
                  ).toLocaleString()}
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={() =>
                  removeFromCart(item.id)
                }
                style={styles.removeButton}
              >
                <Text style={styles.removeText}>
                  Remove item
                </Text>
              </Pressable>
            </View>
          </View>
        )}
      />

      {/* ORDER SUMMARY */}
      <View style={styles.summary}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>
            Subtotal
          </Text>

          <Text style={styles.summaryValue}>
            ₱{total.toLocaleString()}
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>
            Delivery
          </Text>

          <Text style={styles.free}>
            FREE
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>
            Total
          </Text>

          <Text style={styles.totalValue}>
            ₱{total.toLocaleString()}
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={checkout}
          style={({ pressed }) => [
            styles.checkout,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.checkoutText}>
            Place order →
          </Text>
        </Pressable>

        <Text style={styles.secureText}>
          ✓ Your cart is saved automatically on this device.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FA',
  },

  intro: {
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 12,
  },

  heading: {
    color: '#152B3C',
    fontSize: 23,
    fontWeight: '900',
  },

  subheading: {
    color: '#8292A0',
    fontSize: 11,
    marginTop: 4,
  },

  list: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 11,
    borderWidth: 1,
    borderColor: '#E8EEF2',
  },

  art: {
    width: 76,
    height: 82,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emoji: {
    fontSize: 34,
  },

  details: {
    flex: 1,
    paddingLeft: 12,
    justifyContent: 'center',
  },

  name: {
    color: '#172F42',
    fontSize: 14,
    fontWeight: '900',
  },

  unitPrice: {
    color: '#8A99A5',
    fontSize: 10,
    marginTop: 3,
  },

  itemBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 9,
  },

  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  quantityButton: {
    width: 27,
    height: 27,
    borderRadius: 8,
    backgroundColor: '#EAF4F0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  quantityButtonText: {
    color: '#087F5B',
    fontSize: 17,
    fontWeight: '900',
  },

  qty: {
    color: '#172F42',
    fontWeight: '900',
    minWidth: 14,
    textAlign: 'center',
  },

  lineTotal: {
    color: '#087F5B',
    fontSize: 14,
    fontWeight: '900',
  },

  removeButton: {
    alignSelf: 'flex-start',
    marginTop: 7,
  },

  removeText: {
    color: '#D65A5A',
    fontSize: 10,
    fontWeight: '800',
  },

  summary: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 19,
    paddingTop: 15,
    paddingBottom: 12,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderWidth: 1,
    borderColor: '#E8EEF2',
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 9,
  },

  summaryLabel: {
    color: '#8292A0',
    fontSize: 12,
  },

  summaryValue: {
    color: '#526779',
    fontSize: 12,
    fontWeight: '700',
  },

  free: {
    color: '#087F5B',
    fontSize: 11,
    fontWeight: '900',
  },

  divider: {
    height: 1,
    backgroundColor: '#E9EFF3',
    marginVertical: 5,
  },

  totalLabel: {
    color: '#172F42',
    fontSize: 15,
    fontWeight: '900',
  },

  totalValue: {
    color: '#087F5B',
    fontSize: 19,
    fontWeight: '900',
  },

  checkout: {
    backgroundColor: '#087F5B',
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 14,
    marginTop: 7,
  },

  checkoutText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },

  secureText: {
    textAlign: 'center',
    color: '#9AA8B5',
    fontSize: 9,
    marginTop: 9,
  },

  emptyContainer: {
    flex: 1,
    backgroundColor: '#F4F7FA',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 35,
  },

  emptyCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E5F3ED',
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyIcon: {
    fontSize: 43,
  },

  emptyTitle: {
    color: '#152B3C',
    fontSize: 21,
    fontWeight: '900',
    marginTop: 20,
  },

  emptyText: {
    color: '#8292A0',
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 8,
  },

  shopButton: {
    backgroundColor: '#087F5B',
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 22,
    marginTop: 22,
  },

  shopButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F4F7FA',
  },

  muted: {
    color: '#8292A0',
  },

  pressed: {
    opacity: 0.8,
  },
});
