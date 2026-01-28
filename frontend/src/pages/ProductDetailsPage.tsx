import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ShoppingCart, ArrowRight, CheckCircle, AlertCircle, Truck, 
  Shield, ArrowLeft, Minus, Plus, Star, User, MessageSquare, Loader 
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useAdmin } from '../context/AdminContext'; 
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/products/ProductCard';

// Review Interface matches Database
interface Review {
  _id: string; // MongoDB uses _id
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products } = useAdmin(); 
  const { addToCart } = useCart();
  
  const product = products.find((p) => p.id === id);
  const [quantity, setQuantity] = useState(1);

  // ✅ REAL DATA STATE
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoadingReviews, setIsLoadingReviews] = useState(true);
  
  // Form States
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState("");
  const [newReviewName, setNewReviewName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ 1. FETCH REVIEWS FROM BACKEND
  useEffect(() => {
    if (product) {
      setQuantity(1);
      
      fetch(`http://localhost:5000/api/reviews/${product.id}`)
        .then(res => res.json())
        .then(data => {
          setReviews(data);
          setIsLoadingReviews(false);
        })
        .catch(err => {
          console.error("Failed to fetch reviews:", err);
          setIsLoadingReviews(false);
        });
    }
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4); 
  }, [product, products]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
        <Button onClick={() => navigate('/shop')} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Shop
        </Button>
      </div>
    );
  }

  const stock = product.stock ?? 0;
  const isOutOfStock = stock <= 0;

  const handleQuantityChange = (delta: number) => {
    setQuantity(prev => {
      const newQty = prev + delta;
      if (newQty < 1) return 1;
      if (newQty > stock) return stock;
      return newQty;
    });
  };

  const handleAddToCart = () => {
    for(let i = 0; i < quantity; i++) addToCart(product);
  };

  const handleBuyNow = () => {
    for(let i = 0; i < quantity; i++) addToCart(product);
    navigate('/checkout'); 
  };

  // ✅ 2. SUBMIT REVIEW TO BACKEND
  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewComment.trim()) return;

    setIsSubmitting(true);

    const reviewData = {
      productId: product.id,
      user: newReviewName,
      rating: newReviewRating,
      comment: newReviewComment,
      date: new Date().toISOString().split('T')[0] // Format: YYYY-MM-DD
    };

    try {
      const response = await fetch('http://localhost:5000/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reviewData)
      });

      if (response.ok) {
        const savedReview = await response.json();
        setReviews([savedReview, ...reviews]); // Add to list immediately
        setNewReviewName("");
        setNewReviewComment("");
        setNewReviewRating(5);
      } else {
        alert("Failed to save review. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting review:", error);
      alert("Error submitting review.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const averageRating = reviews.length > 0 
    ? reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length 
    : 0;

  return (
    <div className="min-h-screen bg-white pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm text-gray-500 mb-8">
          <Link to="/shop" className="hover:text-[#0047AB] transition-colors">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium truncate max-w-[200px]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          
          {/* Image Section */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="relative bg-gray-50 rounded-3xl overflow-hidden aspect-square border border-gray-100 shadow-sm">
            <img src={product.image || 'https://via.placeholder.com/600'} alt={product.name} className={`w-full h-full object-cover ${isOutOfStock ? 'grayscale opacity-70' : ''}`} />
            {isOutOfStock && <div className="absolute inset-0 flex items-center justify-center bg-black/10"><span className="bg-red-600 text-white px-6 py-2 text-lg font-bold rounded-full shadow-lg">Out of Stock</span></div>}
          </motion.div>

          {/* Details Section */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-blue-50 text-[#0047AB] text-xs font-bold rounded-full uppercase tracking-wider border border-blue-100">{product.category}</span>
                {(product.isNew || product.isNewArrival) && <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full border border-yellow-200">New Arrival</span>}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-4">
                <div className="flex text-yellow-400">
                   {[...Array(5)].map((_, i) => <Star key={i} className={`h-4 w-4 ${i < Math.round(averageRating) ? 'fill-current' : 'text-gray-300'}`} />)}
                </div>
                <span className="text-sm text-gray-500 border-l border-gray-300 pl-4">{reviews.length} Reviews</span>
              </div>
            </div>

            <div className="border-b border-gray-100 pb-6 mb-6">
              <p className="text-4xl font-bold text-[#0047AB]">LKR {product.price.toLocaleString()}</p>
            </div>

            <div className="mb-8">
              <p className="text-gray-600 leading-relaxed text-lg">{product.description || "Experience premium quality with our latest collection."}</p>
            </div>

            <div className="mb-8">
              <span className="block text-sm font-semibold text-gray-900 mb-3">Quantity</span>
              <div className="flex items-center gap-6">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1 || isOutOfStock} className="p-3 hover:bg-gray-100 disabled:opacity-50"><Minus className="h-4 w-4 text-gray-600" /></button>
                  <span className="w-12 text-center font-semibold text-gray-900">{quantity}</span>
                  <button onClick={() => handleQuantityChange(1)} disabled={quantity >= stock || isOutOfStock} className="p-3 hover:bg-gray-100 disabled:opacity-50"><Plus className="h-4 w-4 text-gray-600" /></button>
                </div>
                {isOutOfStock ? <div className="flex items-center gap-2 text-red-600 font-medium"><AlertCircle className="h-5 w-5" /> Unavailable</div> : <div className="flex items-center gap-2 text-green-700 font-medium"><CheckCircle className="h-5 w-5" /> {stock} In Stock</div>}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button onClick={handleAddToCart} disabled={isOutOfStock} className="flex-1 py-4 px-6 rounded-xl border-2 border-[#0047AB] text-[#0047AB] font-bold text-lg hover:bg-[#0047AB] hover:text-white transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"><ShoppingCart className="h-5 w-5" /> Add to Cart</button>
              <button onClick={handleBuyNow} disabled={isOutOfStock} className="flex-1 py-4 px-6 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-lg shadow-lg shadow-yellow-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1">Buy Now <ArrowRight className="h-5 w-5" /></button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl"><Truck className="h-6 w-6 text-[#0047AB] mt-1" /><div><p className="font-bold text-gray-900 text-sm">Island-wide Delivery</p><p className="text-gray-500 text-xs mt-1">Safe shipping</p></div></div>
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl"><Shield className="h-6 w-6 text-[#0047AB] mt-1" /><div><p className="font-bold text-gray-900 text-sm">Warranty Protection</p><p className="text-gray-500 text-xs mt-1">100% Genuine</p></div></div>
            </div>
          </motion.div>
        </div>

        {/* REVIEWS SECTION */}
        <div className="border-t border-gray-200 pt-16 mb-20">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
            <MessageSquare className="h-6 w-6 text-[#0047AB]" /> Customer Reviews
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              {isLoadingReviews ? (
                <div className="flex justify-center p-8"><Loader className="h-8 w-8 animate-spin text-[#0047AB]" /></div>
              ) : reviews.length > 0 ? (
                reviews.map((review) => (
                  <div key={review._id} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#0047AB]/10 rounded-full flex items-center justify-center text-[#0047AB]"><User className="h-5 w-5" /></div>
                        <div><p className="font-bold text-gray-900">{review.user}</p><p className="text-xs text-gray-500">{review.date}</p></div>
                      </div>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />)}
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{review.comment}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 italic p-6 bg-gray-50 rounded-xl">No reviews yet. Be the first!</p>
              )}
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm h-fit">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Write a Review</h3>
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} type="button" onClick={() => setNewReviewRating(star)} className="focus:outline-none transition-transform hover:scale-110">
                        <Star className={`h-6 w-6 ${star <= newReviewRating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input type="text" required value={newReviewName} onChange={(e) => setNewReviewName(e.target.value)} placeholder="John Doe" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0047AB] outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Review</label>
                  <textarea rows={4} required value={newReviewComment} onChange={(e) => setNewReviewComment(e.target.value)} placeholder="Tell us what you liked..." className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0047AB] outline-none resize-none" />
                </div>
                <button type="submit" disabled={isSubmitting} className="w-full py-3 bg-[#0047AB] text-white font-bold rounded-xl hover:bg-blue-800 transition-colors shadow-lg disabled:opacity-70">
                  {isSubmitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-gray-200 pt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((item) => <ProductCard key={item.id} product={item} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}