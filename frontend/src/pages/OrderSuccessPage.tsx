import React, { useEffect, useState, Children } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  Package,
  Truck,
  Phone,
  Mail,
  Download,
  ArrowRight,
  Home } from
'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { useCart } from '../context/CartContext';
export function OrderSuccessPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { items, clearCart, cartTotal } = useCart();
  const [orderDetails] = useState({
    orderId:
    searchParams.get('orderId') || `#${Math.floor(Math.random() * 10000)}`,
    date: new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }),
    total: cartTotal ?? 0,
    items: items.length,
    estimatedDelivery: new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000
    ).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  });
  useEffect(() => {
    // Clear cart after successful order
    const timer = setTimeout(() => {
      clearCart();
    }, 2000);
    return () => clearTimeout(timer);
  }, [clearCart]);
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-3xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible">

        {/* Success Icon */}
        <motion.div className="text-center mb-8" variants={itemVariants}>
          <motion.div
            initial={{
              scale: 0
            }}
            animate={{
              scale: 1
            }}
            transition={{
              type: 'spring',
              stiffness: 200,
              damping: 15,
              delay: 0.2
            }}
            className="inline-block">

            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-green-400 rounded-full blur-2xl opacity-30"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }} />

              <CheckCircle
                className="h-24 w-24 text-green-500 relative z-10"
                strokeWidth={1.5} />

            </div>
          </motion.div>

          <motion.h1
            className="text-3xl sm:text-4xl font-bold text-gray-900 mt-6 mb-2"
            variants={itemVariants}>

            Payment Successful! 🎉
          </motion.h1>
          <motion.p className="text-lg text-gray-600" variants={itemVariants}>
            Thank you for your order. We're preparing your items for delivery.
          </motion.p>
        </motion.div>

        {/* Order Details Card */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-6"
          variants={itemVariants}>

          <div className="bg-gradient-to-r from-primary to-blue-600 px-6 py-4">
            <div className="flex items-center justify-between text-white">
              <div>
                <p className="text-sm opacity-90">Order Number</p>
                <p className="text-2xl font-bold">{orderDetails.orderId}</p>
              </div>
              <Package className="h-12 w-12 opacity-80" />
            </div>
          </div>

          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Order Date</p>
                <p className="font-semibold text-gray-900">
                  {orderDetails.date}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Total Amount</p>
                <p className="font-semibold text-gray-900">
                  LKR {(orderDetails.total ?? 0).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Items</p>
                <p className="font-semibold text-gray-900">
                  {orderDetails.items} Products
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Estimated Delivery</p>
                <p className="font-semibold text-gray-900">
                  {orderDetails.estimatedDelivery}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <div className="flex items-center gap-3 text-green-600 bg-green-50 px-4 py-3 rounded-lg">
                <CheckCircle className="h-5 w-5 flex-shrink-0" />
                <p className="text-sm font-medium">
                  Payment confirmed and order is being processed
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Order Timeline */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-6"
          variants={itemVariants}>

          <h2 className="text-xl font-bold text-gray-900 mb-6">
            What Happens Next?
          </h2>

          <div className="space-y-6">
            <motion.div
              className="flex gap-4"
              whileHover={{
                x: 5
              }}
              transition={{
                duration: 0.2
              }}>

              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-5 w-5" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Order Confirmed
                </h3>
                <p className="text-sm text-gray-600">
                  Your order has been received and payment is confirmed.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="flex gap-4"
              whileHover={{
                x: 5
              }}
              transition={{
                duration: 0.2
              }}>

              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                  <Package className="h-5 w-5" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Processing Order
                </h3>
                <p className="text-sm text-gray-600">
                  We're carefully preparing your furniture for delivery.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="flex gap-4"
              whileHover={{
                x: 5
              }}
              transition={{
                duration: 0.2
              }}>

              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center">
                  <Truck className="h-5 w-5" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Out for Delivery
                </h3>
                <p className="text-sm text-gray-600">
                  Your order will be delivered to your address within 7 days.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Contact & Support */}
        <motion.div
          className="bg-gradient-to-br from-primary to-blue-600 rounded-2xl shadow-lg p-6 text-white mb-6"
          variants={itemVariants}>

          <h2 className="text-xl font-bold mb-4">Need Help?</h2>
          <p className="text-blue-100 mb-4">
            Our team is here to assist you with your order.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href="tel:+94771234567"
              className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg hover:bg-white/20 transition-colors">

              <Phone className="h-5 w-5" />
              <div>
                <p className="text-xs text-blue-100">Call Us</p>
                <p className="font-semibold">+94 77 123 4567</p>
              </div>
            </a>

            <a
              href="mailto:info@mallikafurniture.lk"
              className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg hover:bg-white/20 transition-colors">

              <Mail className="h-5 w-5" />
              <div>
                <p className="text-xs text-blue-100">Email Us</p>
                <p className="font-semibold text-sm">
                  info@mallikafurniture.lk
                </p>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          variants={itemVariants}>

          <Button
            onClick={() => window.print()}
            variant="outline"
            className="flex-1">

            <Download className="h-4 w-4 mr-2" />
            Download Invoice
          </Button>

          <Link to="/my-profile" className="flex-1">
            <Button variant="primary" fullWidth>
              <Package className="h-4 w-4 mr-2" />
              Track Order
            </Button>
          </Link>

          <Link to="/" className="flex-1">
            <Button variant="accent" fullWidth>
              <Home className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </motion.div>

        {/* Additional Info */}
        <motion.div className="mt-8 text-center" variants={itemVariants}>
          <p className="text-sm text-gray-500 mb-4">
            A confirmation email has been sent to your registered email address.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-hover font-medium text-sm">

            Continue Shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </motion.div>
    </div>);

}