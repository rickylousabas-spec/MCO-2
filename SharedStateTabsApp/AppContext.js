import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

const CartContext = createContext(null);
const STORAGE_KEY = '@shared_state_tabs_cart_v2';

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [savingIds, setSavingIds] = useState([]);

  useEffect(() => {
    const loadCart = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);

        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) setCart(parsed);
        }
      } catch (error) {
        console.warn(error);
      } finally {
        setLoaded(true);
      }
    };

    loadCart();
  }, []);

  useEffect(() => {
    if (!loaded) return;

    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(cart)
    ).catch(error => console.warn(error));
  }, [cart, loaded]);

  const addToCart = product => {
    setSavingIds(current =>
      current.includes(product.id)
        ? current
        : [...current, product.id]
    );

    setCart(current => {
      const existing = current.find(
        item => item.id === product.id
      );

      return existing
        ? current.map(item =>
            item.id === product.id
              ? { ...item, qty: item.qty + 1 }
              : item
          )
        : [...current, { ...product, qty: 1 }];
    });

    setSavingIds(current =>
      current.filter(id => id !== product.id)
    );
  };

  const changeQty = (id, amount) => {
    setCart(current =>
      current
        .map(item =>
          item.id === id
            ? { ...item, qty: item.qty + amount }
            : item
        )
        .filter(item => item.qty > 0)
    );
  };

  const removeFromCart = id => {
    setCart(current =>
      current.filter(item => item.id !== id)
    );
  };

  const clearCart = () => setCart([]);

  const count = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const value = useMemo(() => ({
    cart,
    count,
    total,
    loaded,
    savingIds,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
  }), [cart, count, total, loaded, savingIds]);

  return (
    <CartContext.Provider value={value}>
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
