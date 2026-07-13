import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface CartItem {
  id: string;
  title: string;
  desc?: string;
  brand?: string;
  packSize?: string;
  mrp?: number;
  discount?: string;
  rating?: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: any) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalAmount: number;
  isLoggedIn: boolean;
  setIsLoggedIn: (val: boolean) => void;
  wishlist: any[];
  toggleWishlist: (product: any) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const parsePrice = (priceVal: any): number => {
  if (typeof priceVal === 'number') return priceVal;
  if (typeof priceVal === 'string') {
    const cleaned = priceVal.replace(/[₹\s,]|Rs\.?/g, '');
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? 0 : parsed;
  }
  return 0;
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [wishlist, setWishlist] = useState<any[]>([]);

  const addToCart = (product: any) => {
    setCartItems((prevItems) => {
      const id = String(product.id || product.title);
      const existingItem = prevItems.find((item) => item.id === id);

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      const newItem: CartItem = {
        id,
        title: product.title,
        desc:
          product.desc ||
          product.meta ||
          [product.brand, product.packSize].filter(Boolean).join(' | '),
        brand: product.brand,
        packSize: product.packSize,
        mrp: product.mrp ? parsePrice(product.mrp) : undefined,
        discount: product.discount,
        rating: product.rating,
        price: parsePrice(product.price),
        image: product.image || 'https://img.icons8.com/fluency/96/pills.png',
        quantity: 1,
      };

      return [...prevItems, newItem];
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const toggleWishlist = (product: any) => {
    setWishlist((prev) => {
      const id = String(product.id || product.title);
      const exists = prev.some((item) => String(item.id || item.title) === id);
      if (exists) {
        return prev.filter((item) => String(item.id || item.title) !== id);
      } else {
        return [...prev, product];
      }
    });
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalAmount,
        isLoggedIn,
        setIsLoggedIn,
        wishlist,
        toggleWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
