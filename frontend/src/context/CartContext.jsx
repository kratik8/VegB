import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // ✅ Load cart from localStorage
  const [cartItems, setCartItems] = useState(() => {
    const stored = localStorage.getItem("cartItems");
    return stored ? JSON.parse(stored) : [];
  });

  // ✅ Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  // ✅ Add item
  const addToCart = (item) => {
    const exist = cartItems.find((x) => x.name === item.name);
    if (exist) {
      setCartItems(
        cartItems.map((x) =>
          x.name === item.name
            ? { ...x, quantity: x.quantity + 1 }
            : x
        )
      );
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
  };

  // ✅ Remove item
  const removeFromCart = (item) => {
    const exist = cartItems.find((x) => x.name === item.name);
    if (exist.quantity === 1) {
      setCartItems(cartItems.filter((x) => x.name !== item.name));
    } else {
      setCartItems(
        cartItems.map((x) =>
          x.name === item.name
            ? { ...x, quantity: x.quantity - 1 }
            : x
        )
      );
    }
  };

  // ✅ Update custom quantity (supports 0.25, 0.5, etc.)
  const updateCartQuantity = (itemName, quantity) => {
    const value = parseFloat(quantity);
    if (isNaN(value) || value <= 0) return;

    setCartItems(
      cartItems.map((item) =>
        item.name === itemName ? { ...item, quantity: value } : item
      )
    );
  };

  // ✅ Clear Cart
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("cartItems");
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        updateCartQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
