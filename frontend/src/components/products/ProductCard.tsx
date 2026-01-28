import React from 'react';
import { ShoppingCart, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { Badge } from '../ui/Badge';
import { useNavigate } from 'react-router-dom'; // ✅ Import useNavigate

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const navigate = useNavigate(); // ✅ Initialize hook

  // Logic: Check Stock
  const stock = product.stock ?? 0;
  const isOutOfStock = stock <= 0;
  const isLowStock = stock > 0 && stock <= 5;

  // ✅ Function to handle navigation
  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group bg-white rounded-lg border border-gray-100 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col h-full"
    >
      {/* ✅ Image Click triggers Navigation */}
      <div 
        className="relative aspect-square overflow-hidden bg-gray-100 cursor-pointer"
        onClick={handleCardClick}
      >
        <motion.img
          src={product.image || 'https://via.placeholder.com/300'}
          alt={product.name}
          className={`h-full w-full object-cover object-center ${isOutOfStock ? 'opacity-60 grayscale' : ''}`}
          whileHover={{ scale: isOutOfStock ? 1 : 1.1 }}
          transition={{ duration: 0.4 }} 
        />

        <motion.div
          className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"
          initial={false} 
        />

        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/10">
            <span className="bg-red-600 text-white px-3 py-1 text-sm font-bold rounded-full shadow-lg">
              Out of Stock
            </span>
          </div>
        )}

        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.category === 'Electronics' &&
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <Badge variant="accent">Electronics</Badge>
            </motion.div>
          }
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="mb-2">
          <motion.p
            className="text-sm text-gray-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {product.subCategory}
          </motion.p>
          
          {/* ✅ Title Click triggers Navigation */}
          <h3 
            className="text-lg font-medium text-gray-900 line-clamp-2 min-h-[3.5rem] cursor-pointer hover:text-primary transition-colors"
            onClick={handleCardClick}
          >
            {product.name}
          </h3>
        </div>

        <div className="mt-auto">
          <div className="text-xs font-medium mb-2">
            {isOutOfStock ? (
               <span className="text-red-500 flex items-center gap-1">
                 <AlertCircle className="h-3 w-3" /> Unavailable
               </span>
            ) : isLowStock ? (
               <span className="text-orange-600 flex items-center gap-1">
                 <AlertCircle className="h-3 w-3" /> Hurry! Only {stock} left
               </span>
            ) : (
               <span className="text-green-600 flex items-center gap-1">
                 <CheckCircle className="h-3 w-3" /> In Stock ({stock})
               </span>
            )}
          </div>

          <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
            <div className="flex flex-col">
              <motion.span
                className="text-lg font-bold text-primary"
                whileHover={{ scale: 1.05 }}
              >
                LKR {product.price.toLocaleString()}
              </motion.span>
            </div>

            <motion.button
              disabled={isOutOfStock}
              whileTap={{ scale: isOutOfStock ? 1 : 0.9 }}
              whileHover={{ 
                scale: isOutOfStock ? 1 : 1.1, 
                rotate: isOutOfStock ? 0 : 5 
              }}
              // ✅ STOP PROPAGATION: Clicking cart button adds to cart, does NOT open page
              onClick={(e) => {
                e.stopPropagation(); 
                if (!isOutOfStock) addToCart(product);
              }}
              className={`p-2 rounded-full transition-colors shadow-md ${
                isOutOfStock 
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                  : 'bg-gray-100 text-gray-900 hover:bg-primary hover:text-white hover:shadow-lg'
              }`}
              aria-label="Add to cart">
              <ShoppingCart className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}