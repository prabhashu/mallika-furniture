import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  CreditCard,
  MessageCircle,
  ShoppingBag,
  MapPin,
  User,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Navigation,
  Loader2,
  Info,
  Crown,
  Sparkles,
  Percent,
  Minus,
  Plus,
  Trash2
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAdmin } from '../context/AdminContext';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { TextArea } from '../components/ui/TextArea';
import { sriLankanDistricts } from '../data/districts';
import { citiesByDistrict } from '../data/cities';
import { calculateDeliveryCostForCity } from '../data/cityDistances';

type PaymentMethod = 'payhere' | 'whatsapp';

interface DeliveryCostResult {
  distance: number;
  deliveryFee: number;
  perKmRate: number;
  isMember: boolean;
}

export function CheckoutPage() {
  const navigate = useNavigate();
  const { items, total, clearCart, updateQuantity, removeFromCart } = useCart();
  const { addOrder, deliveryRate } = useAdmin();
  const { user, isAuthenticated } = useAuth();
  
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('');
  const [notes, setNotes] = useState('');
  
  // Default to payhere
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('payhere');
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [deliveryCost, setDeliveryCost] = useState<DeliveryCostResult | null>(null);
  const [isCalculatingDelivery, setIsCalculatingDelivery] = useState(false);
  const [deliveryCalculated, setDeliveryCalculated] = useState(false);

  const perKmRate = Number(deliveryRate) || 80;
  const PAYHERE_FEE_PERCENTAGE = 0.03;

  // 1. Check User's Subscription Status
  const isEliteMember = user?.subscription?.isElite && user?.subscription?.status === 'active';

  // 2. Check if Order is Digital (Membership)
  const isDigitalOrder = items.length > 0 && items.every(
    item => item.category === 'Membership' || item.isDigital === true
  );

  // ✅ NEW: Force 'payhere' if it is a digital order (Membership)
  useEffect(() => {
    if (isDigitalOrder) {
        setPaymentMethod('payhere');
    }
  }, [isDigitalOrder]);

  const availableCities = district ? citiesByDistrict[district] || [] : [];
  
  const deliveryFee = isDigitalOrder ? 0 : (isEliteMember ? 0 : (deliveryCost?.deliveryFee || 0));
  
  const subtotalWithDelivery = total + deliveryFee;
  const processingFee =
    paymentMethod === 'payhere' ?
    Math.round(subtotalWithDelivery * PAYHERE_FEE_PERCENTAGE) :
    0;

  const finalTotal = subtotalWithDelivery + processingFee;

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/my-account', { state: { from: '/checkout' } });
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (user) {
      setCustomerName(user.name || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
    }
  }, [user]);

  useEffect(() => {
    if (isDigitalOrder) {
        setDeliveryCalculated(true);
        return;
    }

    if (city && district) {
      handleAutoCalculateDelivery();
    } else {
      setDeliveryCost(null);
      setDeliveryCalculated(false);
    }
  }, [city, isEliteMember, perKmRate, isDigitalOrder]);

  useEffect(() => {
    if (district && availableCities.length > 0) {
      if (!city || !availableCities.includes(city)) {
        setCity(availableCities[0]);
      }
    } else {
      setCity('');
    }
  }, [district]);

  if (!isAuthenticated) return null; 

  if (items.length === 0) {
    navigate('/');
    return null;
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!customerName.trim()) newErrors.customerName = 'Name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';
    if (!phone.trim()) newErrors.phone = 'Phone is required';
    
    if (!isDigitalOrder) {
        if (!address.trim()) newErrors.address = 'Address is required';
        if (!city.trim()) newErrors.city = 'City is required';
        if (!district) newErrors.district = 'Please select a district';
        if (!deliveryCalculated) newErrors.delivery = 'Delivery cost is being calculated';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAutoCalculateDelivery = async () => {
    if (!city) return;
    setIsCalculatingDelivery(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    try {
      const cost = calculateDeliveryCostForCity(city, perKmRate, isEliteMember);
      setDeliveryCost(cost);
      setDeliveryCalculated(true);
    } catch (error) {
      console.error('Delivery calculation error:', error);
      setDeliveryCost({
        distance: 50,
        deliveryFee: isEliteMember ? 0 : 4000,
        perKmRate: perKmRate,
        isMember: isEliteMember
      });
      setDeliveryCalculated(true);
    } finally {
      setIsCalculatingDelivery(false);
    }
  };

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleRemoveItem = (productId: string) => {
    removeFromCart(productId);
  };

  const handlePayHereCheckout = async () => {
    if (!validateForm()) return;
    setIsProcessing(true);
    
    const orderEmail = user?.email || email;

    try {
        // 1. INSTANTLY ACTIVATE if buying Membership
        if (isDigitalOrder && user) {
            await fetch('http://localhost:5000/api/subscription/subscribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: user.id || user._id }) 
            });
        }

        // 2. Create Order Record
        const orderStatus = isDigitalOrder ? 'Completed' : 'Processing'; 
        const orderId = addOrder({
          customerName,
          email: orderEmail,
          phone,
          address: isDigitalOrder ? 'Digital Delivery' : address,
          city: isDigitalOrder ? 'Online' : city,
          district: isDigitalOrder ? 'Online' : district,
          notes,
          status: orderStatus,
          paymentMethod: 'payhere',
          paymentStatus: 'Paid',
          total: finalTotal,
          subtotal: total,
          deliveryFee,
          items: items.map((item) => ({ ...item }))
        });

        await new Promise((resolve) => setTimeout(resolve, 1000));
        clearCart();
        
        // 3. Redirect Logic
        if (isDigitalOrder) {
             navigate('/my-account'); 
        } else {
             navigate(`/order-success?orderId=${orderId}&method=payhere`);
        }

    } catch (error) {
        console.error("Checkout Error", error);
    } finally {
        setIsProcessing(false);
    }
  };

  const handleWhatsAppCheckout = () => {
    if (!validateForm()) return;
    const orderEmail = user?.email || email;
    const orderId = addOrder({
      customerName,
      email: orderEmail,
      phone,
      address: isDigitalOrder ? 'Digital Delivery' : address,
      city: isDigitalOrder ? 'Online' : city,
      district: isDigitalOrder ? 'Online' : district,
      notes,
      status: 'Payment Pending',
      paymentMethod: 'whatsapp',
      paymentStatus: 'Pending',
      total: finalTotal,
      subtotal: total,
      deliveryFee,
      items: items.map((item) => ({ ...item }))
    });
    
    const itemsList = items.map(
      (item) => `- ${item.name} (x${item.quantity}) - LKR ${(item.price * item.quantity).toLocaleString()}`
    ).join('\n');
    
    const deliveryText = isDigitalOrder 
        ? 'Digital Delivery (Activation)' 
        : isEliteMember 
            ? 'FREE (Member Benefit)' 
            : `LKR ${deliveryFee.toLocaleString()}`;

    const message = `🛒 *New Order from Mallika Furniture*

📦 *Order ID:* ${orderId}${isEliteMember ? '\n🌟 *Membership: Active*' : ''}

*Order Details:*
${itemsList}

💰 *Order Summary:*
Subtotal: LKR ${total.toLocaleString()}
Delivery: ${deliveryText}
*Total: LKR ${finalTotal.toLocaleString()}*

👤 *Customer Information:*
Name: ${customerName}
Email: ${orderEmail}
Phone: ${phone}

${!isDigitalOrder ? `📍 *Delivery Address:*
${address}, ${city}, ${district}` : '💻 *Order Type:* Digital Service'}

${notes ? `📝 *Notes:* ${notes}` : ''}

💳 *Payment Method:* Bank Transfer (No Fees)

I will send the payment proof shortly. Thank you!`;

    const whatsappUrl = `https://wa.me/94771234567?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    clearCart();
    navigate(`/payment-pending?orderId=${orderId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}>

        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}>

          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-primary mb-4 transition-colors">
            <ArrowLeft className="h-5 w-5" />
            <span className="font-medium">Back to Cart</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          <p className="text-gray-600 mt-2">Review and complete your order</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            
            {/* Order Items */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <ShoppingBag className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Order Items</h2>
                </div>
                <span className="text-sm text-gray-600">{items.length} {items.length === 1 ? 'item' : 'items'}</span>
              </div>

              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, x: -100 }}
                    transition={{ duration: 0.2 }}
                    className="flex gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">

                    <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-white">
                      <img src={item.image || 'https://via.placeholder.com/150'} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 line-clamp-2 mb-2">{item.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">LKR {item.price.toLocaleString()} each</p>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-lg">
                          <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)} className="p-2 hover:bg-gray-100 rounded-l-lg transition-colors"><Minus className="h-4 w-4 text-gray-600" /></button>
                          <span className="px-3 font-semibold text-gray-900 min-w-[2rem] text-center">{item.quantity}</span>
                          <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)} className="p-2 hover:bg-gray-100 rounded-r-lg transition-colors"><Plus className="h-4 w-4 text-gray-600" /></button>
                        </div>
                        <button onClick={() => handleRemoveItem(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary text-lg">LKR {(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Customer Information */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Customer Information</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Input label="Full Name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Enter your full name" error={errors.customerName} required />
                </div>
                <Input label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" error={errors.email} required disabled={!!user?.email} />
                <Input label="Phone Number" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="077 123 4567" error={errors.phone} required />
              </div>
              {user?.email && <p className="text-xs text-gray-600 mt-2 flex items-center gap-1"><Info className="h-3 w-3" /> Using your account email</p>}
            </div>

            {/* Delivery Address (Hidden for Digital Products) */}
            {!isDigitalOrder ? (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Delivery Address</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">District <span className="text-red-500">*</span></label>
                  <select className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors ${errors.district ? 'border-red-500' : district ? 'border-gray-300' : 'border-amber-400 bg-amber-50'}`} value={district} onChange={(e) => setDistrict(e.target.value)}>
                    <option value="">Select your district</option>
                    {sriLankanDistricts.map((dist) => <option key={dist} value={dist}>{dist}</option>)}
                  </select>
                  {errors.district && <p className="text-red-500 text-xs mt-1">{errors.district}</p>}
                  {!district && <p className="text-amber-700 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> Select district first</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City/Town <span className="text-red-500">*</span></label>
                  <select className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors ${errors.city ? 'border-red-500' : city ? 'border-gray-300' : 'border-amber-400 bg-amber-50'}`} value={city} onChange={(e) => setCity(e.target.value)} disabled={!district}>
                    <option value="">Select your city</option>
                    {availableCities.map((cityName) => <option key={cityName} value={cityName}>{cityName}</option>)}
                  </select>
                  {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                  {!city && district && <p className="text-amber-700 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> Select city to calculate delivery</p>}
                </div>

                <div className="sm:col-span-2">
                  <TextArea label="Street Address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Enter your complete delivery address with landmarks" rows={3} error={errors.address} required />
                </div>

                <div className="sm:col-span-2">
                  <TextArea label="Order Notes (Optional)" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Any special instructions for delivery?" rows={2} />
                </div>
              </div>

              <AnimatePresence mode="wait">
                {isCalculatingDelivery &&
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
                    <div><p className="font-semibold text-blue-900">Calculating exact delivery cost...</p><p className="text-sm text-blue-700">Getting precise distance from Pannala to {city}</p></div>
                  </div>
                </motion.div>
                }

                {deliveryCost && deliveryCalculated && !isCalculatingDelivery &&
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className={`mt-6 p-4 rounded-lg overflow-hidden border-2 ${isEliteMember ? 'bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-300' : 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200'}`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${isEliteMember ? 'bg-amber-400' : 'bg-blue-100'}`}>
                      {isEliteMember ? <Crown className="h-5 w-5 text-white" /> : <Navigation className="h-5 w-5 text-blue-600" />}
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-semibold mb-2 flex items-center gap-2 ${isEliteMember ? 'text-amber-900' : 'text-gray-900'}`}>
                        {isEliteMember ? 'Member Delivery - FREE!' : 'Delivery Cost Calculated'} <CheckCircle className="h-4 w-4 text-green-600" />
                      </h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between items-center"><span className={isEliteMember ? 'text-amber-700' : 'text-gray-600'}>Distance: Pannala → {city}</span><span className={`font-semibold ${isEliteMember ? 'text-amber-900' : 'text-gray-900'}`}>{Math.round(deliveryCost.distance)} km</span></div>
                        {!isEliteMember && <div className="flex justify-between items-center"><span className="text-gray-600">Rate (per km)</span><span className="font-medium text-gray-900">Rs {perKmRate}/km</span></div>}
                        <div className={`flex justify-between items-center pt-2 border-t ${isEliteMember ? 'border-amber-200' : 'border-blue-200'}`}>
                          <span className={`font-semibold ${isEliteMember ? 'text-amber-900' : 'text-gray-900'}`}>{isEliteMember ? 'Total Delivery' : 'Delivery Fee'}</span>
                          {isEliteMember ? <div className="flex items-center gap-2"><span className="text-gray-400 line-through text-sm">LKR {(Math.ceil(deliveryCost.distance) * perKmRate).toLocaleString()}</span><span className="font-bold text-amber-600 text-lg">FREE</span></div> : <span className="font-bold text-blue-600 text-lg">LKR {deliveryCost.deliveryFee.toLocaleString()}</span>}
                        </div>
                      </div>
                      <div className={`mt-3 flex items-start gap-2 text-xs p-2 rounded ${isEliteMember ? 'text-amber-800 bg-amber-100' : 'text-blue-700 bg-blue-100'}`}>
                        <Info className="h-3 w-3 flex-shrink-0 mt-0.5" />
                        <span>{isEliteMember ? 'As a premium member, you enjoy FREE delivery on all orders!' : `Calculated: ${Math.round(deliveryCost.distance)} km × Rs ${perKmRate}/km = Rs ${deliveryCost.deliveryFee.toLocaleString()}`}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
                }
              </AnimatePresence>
            </div>
            ) : (
                // Digital Product Notice
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <Sparkles className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                        <h3 className="font-bold text-blue-900 text-lg">Digital Product</h3>
                        <p className="text-sm text-blue-700">No delivery address needed. Membership will be activated on your account instantly after payment.</p>
                    </div>
                </div>
            )}

            {/* Payment Method */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <CreditCard className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Payment Method</h2>
              </div>
              <div className="space-y-4">
                <button type="button" onClick={() => setPaymentMethod('payhere')} className={`w-full p-4 rounded-lg border-2 transition-all ${paymentMethod === 'payhere' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${paymentMethod === 'payhere' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'}`}><CreditCard className="h-6 w-6" /></div>
                      <div className="text-left"><p className="font-semibold text-gray-900">Pay with Card (PayHere)</p><p className="text-sm text-gray-600">Secure online payment + 3% processing fee</p></div>
                    </div>
                    {paymentMethod === 'payhere' && <CheckCircle className="h-6 w-6 text-primary" />}
                  </div>
                </button>

                {/* ✅ HIDE WHATSAPP if Digital Order */}
                {!isDigitalOrder && (
                <button type="button" onClick={() => setPaymentMethod('whatsapp')} className={`w-full p-4 rounded-lg border-2 transition-all ${paymentMethod === 'whatsapp' ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${paymentMethod === 'whatsapp' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-600'}`}><MessageCircle className="h-6 w-6" /></div>
                      <div className="text-left"><div className="flex items-center gap-2"><p className="font-semibold text-gray-900">Pay via Bank Transfer</p><span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">No Fees</span></div><p className="text-sm text-gray-600">Order via WhatsApp, pay to our bank</p></div>
                    </div>
                    {paymentMethod === 'whatsapp' && <CheckCircle className="h-6 w-6 text-green-500" />}
                  </div>
                </button>
                )}
              </div>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex gap-3">
                  <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    {paymentMethod === 'payhere' ?
                    <div><p className="font-semibold mb-1">PayHere Card Payment</p><p>Instant payment confirmation with 3% processing fee. All major credit and debit cards accepted.</p></div> :
                    <div><p className="font-semibold mb-1">Bank Transfer - No Processing Fees!</p><p>Save 3% by paying directly to our bank account. We'll provide account details via WhatsApp.</p></div>
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center"><ShoppingBag className="h-5 w-5 text-primary" /></div>
                <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>
              </div>

              {isEliteMember &&
              <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mb-4 p-3 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-lg">
                <div className="flex items-center gap-2 text-white"><Crown className="h-5 w-5" /><span className="font-bold text-sm">Premium Member</span></div>
              </motion.div>
              }

              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between text-sm"><span className="text-gray-600">Subtotal ({items.length} items)</span><span className="font-medium text-gray-900">LKR {total.toLocaleString()}</span></div>
                
                {/* Delivery Row */}
                <div className="flex justify-between text-sm">
                  <div className="flex items-center gap-1"><span className="text-gray-600">Delivery</span>{deliveryCost && <span className="text-xs text-gray-500">({Math.round(deliveryCost.distance)}km × Rs {perKmRate})</span>}</div>
                  
                  {/* Digital Order -> Free */}
                  {isDigitalOrder ? (
                      <span className="font-bold text-green-600">Digital (Free)</span>
                  ) : (
                      /* Physical Order Logic */
                      isCalculatingDelivery ? <span className="text-blue-600 text-xs font-medium flex items-center gap-1"><Loader2 className="h-3 w-3 animate-spin" /> Calculating...</span> :
                      deliveryCalculated ? 
                        (isEliteMember ? <div className="flex items-center gap-2"><span className="text-gray-400 line-through text-xs">LKR {deliveryCost ? deliveryCost.deliveryFee : 0}</span><span className="font-bold text-amber-600">FREE</span></div> : 
                        <span className="font-medium text-gray-900">LKR {deliveryFee.toLocaleString()}</span>) :
                      <span className="text-amber-600 text-xs font-medium">Select city</span>
                  )}
                </div>

                {isEliteMember && deliveryCalculated && !isDigitalOrder &&
                <div className="flex items-center gap-2 text-xs text-amber-700 bg-amber-50 p-2 rounded"><Sparkles className="h-3 w-3" /><span>Member benefit: Save Rs {deliveryCost ? deliveryCost.deliveryFee.toLocaleString() : 0}!</span></div>
                }
                
                {paymentMethod === 'payhere' && processingFee > 0 && (deliveryCalculated || isDigitalOrder) &&
                <div className="flex justify-between text-sm"><div className="flex items-center gap-1"><Percent className="h-3 w-3 text-gray-500" /><span className="text-gray-600">Processing Fee (3%)</span></div><span className="font-medium text-gray-900">LKR {processingFee.toLocaleString()}</span></div>
                }
                
                <div className="flex justify-between text-lg font-bold pt-3 border-t border-gray-200">
                  <span className="text-gray-900">Total</span>
                  <span className="text-primary">
                    {deliveryCalculated || isDigitalOrder ? `LKR ${finalTotal.toLocaleString()}` : 'Calculating...'}
                  </span>
                </div>
                
                {paymentMethod === 'whatsapp' && processingFee === 0 && (deliveryCalculated || isDigitalOrder) &&
                <div className="flex items-center gap-2 text-xs text-green-700 bg-green-50 p-2 rounded"><CheckCircle className="h-3 w-3" /><span>Save LKR {Math.round(subtotalWithDelivery * PAYHERE_FEE_PERCENTAGE).toLocaleString()} with bank transfer!</span></div>
                }
              </div>

              <div className="mt-6">
                {paymentMethod === 'payhere' ?
                <Button onClick={handlePayHereCheckout} disabled={isProcessing || (!deliveryCalculated && !isDigitalOrder) || isCalculatingDelivery} fullWidth size="lg" className="bg-primary hover:bg-primary-hover">
                  {isProcessing ? <span className="flex items-center justify-center gap-2"><Loader2 className="h-5 w-5 animate-spin" /> Processing...</span> : isCalculatingDelivery ? <span className="flex items-center justify-center gap-2"><Loader2 className="h-5 w-5 animate-spin" /> Calculating...</span> : <span className="flex items-center justify-center gap-2"><CreditCard className="h-5 w-5" /> {deliveryCalculated || isDigitalOrder ? `Pay Now - LKR ${finalTotal.toLocaleString()}` : 'Select City First'}</span>}
                </Button> :
                <Button onClick={handleWhatsAppCheckout} disabled={(!deliveryCalculated && !isDigitalOrder) || isCalculatingDelivery} fullWidth size="lg" className="bg-green-600 hover:bg-green-700">
                  {isCalculatingDelivery ? <span className="flex items-center justify-center gap-2"><Loader2 className="h-5 w-5 animate-spin" /> Calculating...</span> : <span className="flex items-center justify-center gap-2"><MessageCircle className="h-5 w-5" /> {deliveryCalculated || isDigitalOrder ? 'Order via WhatsApp' : 'Select City First'}</span>}
                </Button>
                }
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                <span>Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>);
}