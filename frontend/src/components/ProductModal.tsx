import React from 'react';
import { X, ShoppingCart, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { Button } from '../ui/Button';
import { useNavigate } from 'react-router-dom';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  if (!isOpen || !product) return null;

  const stock = product.stock ?? 0;
  const isOutOfStock = stock <= 0;

  const handleBuyNow = () => {
    addToCart(product);
    onClose();
    navigate('/cart'); // Or /checkout
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        
        {/* Dark Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
        >
          
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="h-6 w-6 text-gray-500" />
          </button>

          {/* LEFT: Large Image */}
          <div className="w-full md:w-1/2 bg-gray-100 relative">
            <img 
              src={product.image} 
              alt={product.name} 
              className={`w-full h-full object-cover max-h-[400px] md:max-h-full ${isOutOfStock ? 'grayscale opacity-70' : ''}`} 
            />
            {isOutOfStock && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-red-600 text-white px-4 py-2 font-bold rounded shadow-lg">
                  Out of Stock
                </span>
              </div>
            )}
          </div>

          {/* RIGHT: Details & Buttons */}
          <div className="w-full md:w-1/2 p-8 flex flex-col overflow-y-auto">
            <div className="mb-auto">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-primary text-sm font-bold uppercase tracking-wider">
                  {product.category}
                </span>
                {product.isNew && (
                  <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-bold">NEW</span>
                )}
              </div>
              
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h2>
              
              <p className="text-3xl font-bold text-primary mb-4">
                LKR {product.price.toLocaleString()}
              </p>

              <div className="flex items-center gap-2 mb-6">
                {isOutOfStock ? (
                  <span className="text-red-500 flex items-center text-sm font-medium">
                    <AlertCircle className="h-4 w-4 mr-1" /> Out of Stock
                  </span>
                ) : (
                  <span className="text-green-600 flex items-center text-sm font-medium">
                    <CheckCircle className="h-4 w-4 mr-1" /> In Stock ({stock} available)
                  </span>
                )}
              </div>

              <p className="text-gray-600 leading-relaxed mb-8">
                {product.description || "Experience premium quality with our latest collection. Designed for durability and style."}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-4">
              <Button 
                variant="outline" 
                className="flex-1 py-3"
                onClick={() => addToCart(product)}
                disabled={isOutOfStock}
              >
                Add to Cart
              </Button>
              <Button 
                className="flex-1 py-3 bg-yellow-400 hover:bg-yellow-500 text-black font-bold"
                onClick={handleBuyNow}
                disabled={isOutOfStock}
              >
                Buy Now <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}