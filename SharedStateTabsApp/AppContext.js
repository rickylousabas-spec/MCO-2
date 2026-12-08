import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [saving, setSaving] = useState(false);

  const addToCart = async (product) => {
    setSaving(true);

    // Simulate a short save operation for this exercise.
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setCart((currentCart) => [...currentCart, product]);
    setSaving(false);
  };

  const removeFromCart = (indexToRemove) => {
    setCart((currentCart) =>
      currentCart.filter((item, index) => index !== indexToRemove)
    );
  };

  return (
    <CartContext.Provider
      value={{ cart, saving, addToCart, removeFromCart }}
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
