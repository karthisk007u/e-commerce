import { createContext, useState, useCallback } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem('librarySystemCart');
    return stored ? JSON.parse(stored) : [];
  });

  const updateLocalStorage = useCallback((items) => {
    localStorage.setItem('librarySystemCart', JSON.stringify(items));
  }, []);

  const addToCart = useCallback((product, quantity = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.productId === product._id);
      let updated;

      if (existing) {
        updated = prevCart.map((item) =>
          item.productId === product._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        updated = [
          ...prevCart,
          {
            productId: product._id,
            productName: product.name,
            price: product.price,
            quantity,
            image: product.image,
          },
        ];
      }

      updateLocalStorage(updated);
      return updated;
    });
  }, [updateLocalStorage]);

  const removeFromCart = useCallback((productId) => {
    setCart((prevCart) => {
      const updated = prevCart.filter((item) => item.productId !== productId);
      updateLocalStorage(updated);
      return updated;
    });
  }, [updateLocalStorage]);

  const updateQuantity = useCallback((productId, quantity) => {
    setCart((prevCart) => {
      const updated =
        quantity <= 0
          ? prevCart.filter((item) => item.productId !== productId)
          : prevCart.map((item) =>
              item.productId === productId ? { ...item, quantity } : item
            );
      updateLocalStorage(updated);
      return updated;
    });
  }, [updateLocalStorage]);

  const clearCart = useCallback(() => {
    setCart([]);
    updateLocalStorage([]);
  }, [updateLocalStorage]);

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount: cart.length,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
