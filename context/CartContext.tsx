import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CartItem, Product, LensSelection } from '../constants/types';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, lensSelection?: LensSelection) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  cartTotal: number;
  subTotal: number;
  itemCount: number;
  bogoDiscount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (product: Product, lensSelection?: LensSelection) => {
    const newItem: CartItem = {
      id: Math.random().toString(36).substr(2, 9),
      product,
      lensSelection,
      quantity: 1,
    };
    setItems((prev) => [...prev, newItem]);
  };

  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return;
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const itemCount = items.reduce((count, item) => count + item.quantity, 0);

  // Buy 1 Get 1 Free Logic (Discount the cheapest frame if 2 or more items)
  let subTotal = 0;
  let bogoDiscount = 0;

  if (itemCount >= 2) {
    // Flatten cart into individual items for calculation
    let allPrices: number[] = [];
    items.forEach(item => {
      for(let i=0; i < item.quantity; i++) {
        // According to user request: "display the price for 1 glass"
        // We discount the frame price of the cheapest glasses
        allPrices.push(item.product.price);
        subTotal += item.product.price + (item.lensSelection?.lensPrice || 0);
      }
    });

    // Sort prices ascending
    allPrices.sort((a, b) => a - b);
    
    // Calculate how many pairs of 2 we have
    const pairs = Math.floor(allPrices.length / 2);
    
    // Sum the cheapest 'pairs' number of frame prices
    for(let i=0; i < pairs; i++) {
      bogoDiscount += allPrices[i];
    }
  } else {
    subTotal = items.reduce((total, item) => {
      const productPrice = item.product.price;
      const lensPrice = item.lensSelection?.lensPrice || 0;
      return total + (productPrice + lensPrice) * item.quantity;
    }, 0);
  }

  const cartTotal = subTotal - bogoDiscount;

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartTotal,
        itemCount,
        bogoDiscount, // Expose discount to UI
        subTotal,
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
