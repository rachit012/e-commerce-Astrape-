import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axiosConfig';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const { userInfo } = useAuth();

  useEffect(() => {
    const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(localCart);
  }, []);

  useEffect(() => {
    const fetchAndSyncCart = async () => {
      if (userInfo) {
        const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
        if (localCart.length > 0) {
          const { data: syncedCart } = await api.post('/cart/sync', { localCart });
          setCart(syncedCart);
          localStorage.removeItem('cart');
        } else {
          const { data } = await api.get('/cart');
          setCart(data);
        }
      } else {
        const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
        setCart(localCart);
      }
    };
    fetchAndSyncCart();
  }, [userInfo]);

  useEffect(() => {
    if (!userInfo) {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart, userInfo]);
  
  const addToCart = async (product, quantity = 1) => {
    if (userInfo) {
      const { data } = await api.post('/cart/add', { productId: product._id, quantity });
      setCart(data);
    } else {
      setCart(prevCart => {
        const existingItem = prevCart.find(item => item.product._id === product._id);
        if (existingItem) {
          return prevCart.map(item =>
            item.product._id === product._id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [...prevCart, { product, quantity }];
      });
    }
  };

  const removeFromCart = async (productId) => {
    if (userInfo) {
      const { data } = await api.delete(`/cart/remove/${productId}`);
      setCart(data);
    } else {
      setCart(prevCart => prevCart.filter(item => item.product._id !== productId));
    }
  };

  return (
    <CartContext.Provider value={{ cart, setCart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
    return useContext(CartContext);
}