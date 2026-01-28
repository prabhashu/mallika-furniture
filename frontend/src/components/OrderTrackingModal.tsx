import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Package,
  CheckCircle,
  Clock,
  Truck,
  MapPin,
  Phone,
  Mail,
  Calendar,
  CreditCard } from
'lucide-react';
import { Order } from '../types';
interface OrderTrackingModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}
export function OrderTrackingModal({
  order,
  isOpen,
  onClose
}: OrderTrackingModalProps) {
  if (!order) return null;
  const statusSteps: Order['status'][] = [
  'Payment Pending',
  'Processing',
  'Preparing Order',
  'Ready for Pickup',
  'Out for Delivery',
  'Delivered'];

  const currentStepIndex = statusSteps.indexOf(order.status);
  const isCancelled = order.status === 'Cancelled';
  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Payment Pending':
        return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'Processing':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'Preparing Order':
        return 'text-indigo-600 bg-indigo-50 border-indigo-200';
      case 'Ready for Pickup':
        return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'Out for Delivery':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'Delivered':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'Cancelled':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };
  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'Payment Pending':
        return <Clock className="h-5 w-5" />;
      case 'Processing':
      case 'Preparing Order':
        return <Package className="h-5 w-5" />;
      case 'Ready for Pickup':
      case 'Out for Delivery':
        return <Truck className="h-5 w-5" />;
      case 'Delivered':
        return <CheckCircle className="h-5 w-5" />;
      default:
        return <Package className="h-5 w-5" />;
    }
  };
  return (
    <AnimatePresence>
      {isOpen &&
      <>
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
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm" />


          <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
            y: 20
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
            y: 20
          }}
          transition={{
            type: 'spring',
            damping: 25,
            stiffness: 300
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4">

            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Track Your Order
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    Order ID: {order.id}
                  </p>
                </div>
                <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors">

                  <X className="h-6 w-6 text-gray-500" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Current Status Banner */}
                <div
                className={`rounded-xl p-4 border-2 ${getStatusColor(order.status)}`}>

                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0">
                      {getStatusIcon(order.status)}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-lg">{order.status}</p>
                      <p className="text-sm opacity-90">
                        {order.status === 'Delivered' ?
                      'Your order has been successfully delivered!' :
                      order.status === 'Out for Delivery' ?
                      'Your order is on the way to you' :
                      order.status === 'Payment Pending' ?
                      'Waiting for payment confirmation' :
                      'Your order is being processed'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Order Timeline */}
                {!isCancelled &&
              <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="font-semibold text-gray-900 mb-6 flex items-center gap-2">
                      <Truck className="h-5 w-5 text-primary" />
                      Order Progress
                    </h3>

                    <div className="relative">
                      {/* Progress Line */}
                      <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gray-300"></div>
                      <div
                    className="absolute left-6 top-8 w-0.5 bg-primary transition-all duration-500"
                    style={{
                      height: `${currentStepIndex / (statusSteps.length - 1) * 100}%`
                    }}>
                  </div>

                      {/* Status Steps */}
                      <div className="space-y-6 relative">
                        {statusSteps.map((status, index) => {
                      const isActive = index <= currentStepIndex;
                      const isCurrent = status === order.status;
                      return (
                        <motion.div
                          key={status}
                          initial={{
                            opacity: 0,
                            x: -20
                          }}
                          animate={{
                            opacity: 1,
                            x: 0
                          }}
                          transition={{
                            delay: index * 0.1
                          }}
                          className="flex items-center gap-4">

                              <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${isCurrent ? 'bg-primary border-primary text-white shadow-lg scale-110' : isActive ? 'bg-primary/10 border-primary text-primary' : 'bg-white border-gray-300 text-gray-400'}`}>

                                {getStatusIcon(status)}
                              </div>
                              <div className="flex-1">
                                <p
                              className={`font-medium ${isCurrent ? 'text-primary' : isActive ? 'text-gray-900' : 'text-gray-500'}`}>

                                  {status}
                                </p>
                                {isCurrent &&
                            <p className="text-xs text-gray-600 mt-0.5">
                                    Current Status
                                  </p>
                            }
                              </div>
                              {isCurrent &&
                          <motion.div
                            initial={{
                              scale: 0
                            }}
                            animate={{
                              scale: 1
                            }}
                            className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">

                                  Active
                                </motion.div>
                          }
                            </motion.div>);

                    })}
                      </div>
                    </div>
                  </div>
              }

                {/* Order Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Calendar className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold text-gray-900">
                        Order Information
                      </h3>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Order Date</span>
                        <span className="font-medium text-gray-900">
                          {new Date(order.date).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Payment Method</span>
                        <span className="font-medium text-gray-900">
                          {order.paymentMethod === 'payhere' ?
                        'Card Payment' :
                        'Bank Transfer'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Payment Status</span>
                        <span
                        className={`font-medium ${order.paymentStatus === 'Confirmed' ? 'text-green-600' : 'text-amber-600'}`}>

                          {order.paymentStatus}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold text-gray-900">
                        Delivery Address
                      </h3>
                    </div>
                    <div className="text-sm">
                      <p className="font-medium text-gray-900">
                        {order.customerName}
                      </p>
                      <p className="text-gray-600 mt-1">{order.address}</p>
                      <p className="text-gray-600">
                        {order.city}, {order.district}
                      </p>
                      <p className="text-gray-600 mt-2 flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {order.phone}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Package className="h-5 w-5 text-primary" />
                    Order Items
                  </h3>
                  <div className="space-y-3">
                    {order.items.map((item) =>
                  <div
                    key={item.id}
                    className="flex gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">

                        <div className="w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-white">
                          <img
                        src={
                        item.image || 'https://via.placeholder.com/150'
                        }
                        alt={item.name}
                        className="w-full h-full object-cover" />

                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 line-clamp-2">
                            {item.name}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            Qty: {item.quantity} × LKR{' '}
                            {item.price.toLocaleString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-primary">
                            LKR {(item.price * item.quantity).toLocaleString()}
                          </p>
                        </div>
                      </div>
                  )}
                  </div>
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <CreditCard className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold text-gray-900">
                      Order Summary
                    </h3>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium text-gray-900">
                        LKR {order.subtotal.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Delivery Fee</span>
                      <span className="font-medium text-gray-900">
                        LKR {order.deliveryFee.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-gray-300">
                      <span className="font-semibold text-gray-900">Total</span>
                      <span className="font-bold text-primary text-lg">
                        LKR {order.total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Contact Support */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">
                    Need Help?
                  </h3>
                  <p className="text-sm text-blue-800 mb-3">
                    Contact our support team for any questions about your order.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                    href="tel:+94771234567"
                    className="flex items-center gap-2 text-sm text-blue-700 hover:text-blue-900">

                      <Phone className="h-4 w-4" />
                      +94 77 123 4567
                    </a>
                    <a
                    href="mailto:info@mallikafurniture.lk"
                    className="flex items-center gap-2 text-sm text-blue-700 hover:text-blue-900">

                      <Mail className="h-4 w-4" />
                      info@mallikafurniture.lk
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}