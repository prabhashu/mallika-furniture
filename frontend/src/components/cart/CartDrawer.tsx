import React from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { CartItem } from './CartItem';
import { Button } from '../ui/Button';
export function CartDrawer() {
  const navigate = useNavigate();
  const { items, isCartOpen, setIsCartOpen, total } = useCart();
  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };
  const handleClose = () => {
    setIsCartOpen(false);
  };
  return (
    <AnimatePresence>
      {isCartOpen &&
      <>
          {/* Backdrop */}
          <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm" />


          {/* Drawer */}
          <motion.div
          initial={{
            x: '100%'
          }}
          animate={{
            x: 0
          }}
          exit={{
            x: '100%'
          }}
          transition={{
            type: 'spring',
            damping: 25,
            stiffness: 200
          }}
          className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col">

            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Shopping Cart</h2>
              <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors">

                <X className="h-6 w-6 text-gray-500" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ?
            <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <svg
                  className="w-12 h-12 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">

                      <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />

                    </svg>
                  </div>
                  <p className="text-gray-500 mb-2">Your cart is empty</p>
                  <p className="text-sm text-gray-400">
                    Add some items to get started
                  </p>
                </div> :

            <div className="space-y-4">
                  {items.map((item) =>
              <CartItem key={item.id} item={item} />
              )}
                </div>
            }
            </div>

            {/* Footer */}
            {items.length > 0 &&
          <div className="border-t border-gray-200 p-6 space-y-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">
                    LKR {total.toLocaleString()}
                  </span>
                </div>
                <Button
              onClick={handleCheckout}
              fullWidth
              size="lg"
              className="bg-primary hover:bg-primary-hover">

                  Proceed to Checkout
                </Button>
                <button
              onClick={handleClose}
              className="w-full text-center text-sm text-gray-600 hover:text-gray-900 transition-colors">

                  Continue Shopping
                </button>
              </div>
          }
          </motion.div>
        </>
      }
    </AnimatePresence>);

}