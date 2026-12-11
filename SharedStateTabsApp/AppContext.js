import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CartContext = createContext();
const STORAGE_KEY = 'cart';

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]); // [{ id, name, price, emoji, qty }]
  const [savingId, setSavingId] = useState(null);
  const [loaded, setLoaded] = useState(false);

  // Load the saved cart once when the app opens.
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => saved && setCart(JSON.parse(saved)))
      .catch((error) => console.warn('Could not load cart', error))
      .finally(() => setLoaded(true));
  }, []);

  // Save every change, but only after loading is done.
  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cart)).catch((error) =>
      console.warn('Could not save cart', error)
    );
  }, [cart, loaded]);

  const addToCart = async (product) => {
    setSavingId(product.id);

    // Simulate a short save operation for this exercise.
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setCart((current) =>
      current.some((item) => item.id === product.id)
        ? current.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
          )
        : [...current, { ...product, qty: 1 }]
    );
    setSavingId(null);
  };

  // A quantity of 0 removes the item.
  const changeQty = (id, amount) =>
    setCart((current) =>
      current
        .map((item) => (item.id === id ? { ...item, qty: item.qty + amount } : item))
        .filter((item) => item.qty > 0)
    );

  const removeFromCart = (id) =>
    setCart((current) => current.filter((item) => item.id !== id));

  const clearCart = () => setCart([]);

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart, count, total, loaded, savingId,
        addToCart, changeQty, removeFromCart, clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
}
