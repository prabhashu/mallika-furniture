import React, { useEffect, useState, createContext, useContext } from 'react';
import { CartItem, Product } from '../types';
import { useAdmin } from './AdminContext'; // ✅ IMPORTED ADMIN CONTEXT

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  total: number;
  cartTotal: number; // Alias for compatibility
  shippingCost: number; // ✅ ADDED: Dynamic shipping cost
  grandTotal: number;   // ✅ ADDED: Final total with shipping
  freeDeliveryThreshold: number; // ✅ ADDED: Threshold info
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: {children: React.ReactNode;}) {
  const { settings } = useAdmin(); // ✅ GET SETTINGS FROM ADMIN PANEL
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('mallika-cart');
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch (error) {
      console.error('Error loading cart:', error);
      setItems([]);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('mallika-cart', JSON.stringify(items));
    } catch (error) {
      console.error('Error saving cart:', error);
    }
  }, [items]);

  // Calculate subtotal safely
  const total = items.reduce((sum, item) => {
    const itemPrice = Number(item.price) || 0;
    const itemQuantity = Number(item.quantity) || 0;
    return sum + itemPrice * itemQuantity;
  }, 0);

  // Calculate item count safely
  const itemCount = items.reduce((count, item) => {
    return count + (Number(item.quantity) || 0);
  }, 0);

  // ✅ LOGIC: Calculate Dynamic Shipping
  // If settings are not loaded yet, use defaults (500 fee, 50,000 threshold)
  const deliveryFee = Number(settings?.deliveryFee) || 500;
  const freeDeliveryThreshold = Number(settings?.freeDeliveryThreshold) || 50000;

  // If subtotal > threshold, shipping is 0. Otherwise, use fee.
  const shippingCost = total >= freeDeliveryThreshold ? 0 : deliveryFee;
  
  // Final Total to pay
  const grandTotal = total + shippingCost;

  const addToCart = (product: Product) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);
      if (existingItem) {
        return currentItems.map((item) =>
        item.id === product.id ?
        {
          ...item,
          quantity: item.quantity + 1
        } :
        item
        );
      }
      return [
      ...currentItems,
      {
        ...product,
        quantity: 1
      }];

    });
  };

  const removeFromCart = (productId: string) => {
    setItems((currentItems) =>
    currentItems.filter((item) => item.id !== productId)
    );
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((currentItems) =>
    currentItems.map((item) =>
    item.id === productId ?
    {
      ...item,
      quantity
    } :
    item
    )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        total,
        cartTotal: total,
        shippingCost, // ✅ PASS DYNAMIC SHIPPING
        grandTotal,   // ✅ PASS GRAND TOTAL
        freeDeliveryThreshold, // ✅ PASS THRESHOLD
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart
      }}>

      {children}
    </CartContext.Provider>);

}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}