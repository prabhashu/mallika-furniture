import React, { useEffect, useState, createContext, useContext } from 'react';
import { Product, Order, CartItem } from '../types';
import { products as initialProducts } from '../data/products';
interface AdminContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'date'>) => string;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  confirmPayment: (orderId: string) => void;
  getOrderById: (orderId: string) => Order | undefined;
  deliveryRate: number;
  updateDeliveryRate: (rate: number) => void;
  featuredDealId: string;
  updateFeaturedDeal: (productId: string) => void;
  refreshOrders: () => void;
}
const AdminContext = createContext<AdminContextType | undefined>(undefined);
export function AdminProvider({ children }: {children: React.ReactNode;}) {
  // Initialize products from localStorage or default data
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('mallika-admin-products');
    return saved ? JSON.parse(saved) : initialProducts;
  });
  // Initialize orders from localStorage
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('mallika-orders');
    return saved ? JSON.parse(saved) : [];
  });
  const [deliveryRate, setDeliveryRate] = useState(() => {
    const saved = localStorage.getItem('mallika-delivery-rate');
    return saved ? Number(saved) : 150;
  });
  const [featuredDealId, setFeaturedDealId] = useState(() => {
    return localStorage.getItem('mallika-featured-deal') || '2';
  });
  // Function to refresh orders from localStorage
  const refreshOrders = () => {
    const saved = localStorage.getItem('mallika-orders');
    if (saved) {
      try {
        const parsedOrders = JSON.parse(saved);
        setOrders(parsedOrders);
      } catch (error) {
        console.error('Error parsing orders:', error);
      }
    }
  };
  // Listen for storage changes (real-time updates across tabs)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'mallika-orders' && e.newValue) {
        try {
          const updatedOrders = JSON.parse(e.newValue);
          setOrders(updatedOrders);
        } catch (error) {
          console.error('Error parsing orders from storage event:', error);
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);
  // Periodic refresh for same-tab updates (every 2 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      refreshOrders();
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  // Persist products
  useEffect(() => {
    localStorage.setItem('mallika-admin-products', JSON.stringify(products));
  }, [products]);
  // Persist orders
  useEffect(() => {
    localStorage.setItem('mallika-orders', JSON.stringify(orders));
  }, [orders]);
  // Persist settings
  useEffect(() => {
    localStorage.setItem('mallika-delivery-rate', deliveryRate.toString());
  }, [deliveryRate]);
  useEffect(() => {
    localStorage.setItem('mallika-featured-deal', featuredDealId);
  }, [featuredDealId]);
  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: Math.random().toString(36).substr(2, 9)
    };
    setProducts((prev) => [newProduct, ...prev]);
  };
  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
    prev.map((p) =>
    p.id === id ?
    {
      ...p,
      ...updates
    } :
    p
    )
    );
  };
  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };
  const addOrder = (orderData: Omit<Order, 'id' | 'date'>): string => {
    const orderId = `ORD-${Math.floor(Math.random() * 10000)}`;
    const newOrder: Order = {
      ...orderData,
      id: orderId,
      date: new Date().toISOString()
    };
    // Update state and localStorage immediately
    setOrders((prev) => {
      const updatedOrders = [newOrder, ...prev];
      // Force immediate localStorage update
      localStorage.setItem('mallika-orders', JSON.stringify(updatedOrders));
      return updatedOrders;
    });
    return orderId;
  };
  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) => {
      const updatedOrders = prev.map((order) =>
      order.id === orderId ?
      {
        ...order,
        status
      } :
      order
      );
      // Force immediate localStorage update
      localStorage.setItem('mallika-orders', JSON.stringify(updatedOrders));
      return updatedOrders;
    });
  };
  const confirmPayment = (orderId: string) => {
    setOrders((prev) => {
      const updatedOrders = prev.map((order) =>
      order.id === orderId ?
      {
        ...order,
        paymentStatus: 'Confirmed',
        status: 'Processing'
      } :
      order
      );
      // Force immediate localStorage update
      localStorage.setItem('mallika-orders', JSON.stringify(updatedOrders));
      return updatedOrders;
    });
  };
  const getOrderById = (orderId: string): Order | undefined => {
    return orders.find((order) => order.id === orderId);
  };
  const updateDeliveryRate = (rate: number) => {
    setDeliveryRate(rate);
  };
  const updateFeaturedDeal = (productId: string) => {
    setFeaturedDealId(productId);
  };
  return (
    <AdminContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        orders,
        addOrder,
        updateOrderStatus,
        confirmPayment,
        getOrderById,
        deliveryRate,
        updateDeliveryRate,
        featuredDealId,
        updateFeaturedDeal,
        refreshOrders
      }}>

      {children}
    </AdminContext.Provider>);

}
export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}