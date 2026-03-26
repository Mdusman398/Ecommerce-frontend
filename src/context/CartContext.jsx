import { createContext, useState, useEffect, useContext } from 'react';
import { toast } from 'react-toastify';
import { cartService, orderService } from '../services/api';

export const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initCart = async () => {
      const saved = await cartService.getCart();
      setCartItems(saved);
      setLoading(false);
    };
    initCart();
  }, []);

  const saveCart = async (cart) => {
    await cartService.saveCart(cart);
  };

  const placeOrder = async (orderData) => {
    try {
      const response = await orderService.createOrder(orderData);
      await clearCart();
      return response;
    } catch (error) {
      toast.error('Failed to place order');
      throw error;
    }
  };

  const addToCart = async (product, quantity = 1) => {
    const existing = cartItems.find(item => item.id === product.id);
    let updated;
    if (existing) {
      updated = cartItems.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
      );
      toast.info(`Updated ${product.name} quantity`);
    } else {
      updated = [...cartItems, { ...product, quantity }];
      toast.success(`${product.name} added to cart`);
    }
    setCartItems(updated);
    await saveCart(updated);
  };

  const removeFromCart = async (id) => {
    const updated = cartItems.filter(item => item.id !== id);
    setCartItems(updated);
    await saveCart(updated);
    toast.error('Removed from cart');
  };

  const updateQuantity = async (id, quantity) => {
    if (quantity <= 0) {
      await removeFromCart(id);
      return;
    }
    const updated = cartItems.map(item => item.id === id ? { ...item, quantity } : item);
    setCartItems(updated);
    await saveCart(updated);
  };

  const clearCart = async () => {
    setCartItems([]);
    await saveCart([]);
  };

  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart, 
      placeOrder,
      cartTotal, 
      cartCount,
      loading 
    }}>
      {children}
    </CartContext.Provider>
  );
};
