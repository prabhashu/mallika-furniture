import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle,
  Package,
  User,
  MapPin,
  CreditCard,
  MessageCircle,
  Truck,
  Clock,
  XCircle,
  ChevronRight,
  AlertTriangle } from
'lucide-react';
import { Order } from '../../types';
import { Button } from '../ui/Button';
interface OrderDetailsModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirmPayment: (orderId: string) => void;
  onUpdateStatus: (orderId: string, status: Order['status']) => void;
}
export function OrderDetailsModal({
  order,
  isOpen,
  onClose,
  onConfirmPayment,
  onUpdateStatus
}: OrderDetailsModalProps) {
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  if (!order) return null;
  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Payment Pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Processing':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Preparing Order':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Ready for Pickup':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Out for Delivery':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Delivered':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };
  const getPaymentStatusColor = (status: Order['paymentStatus']) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Failed':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };
  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'Payment Pending':
        return <Clock className="h-5 w-5" />;
      case 'Processing':
        return <Package className="h-5 w-5" />;
      case 'Preparing Order':
        return <Package className="h-5 w-5" />;
      case 'Ready for Pickup':
        return <CheckCircle className="h-5 w-5" />;
      case 'Out for Delivery':
        return <Truck className="h-5 w-5" />;
      case 'Delivered':
        return <CheckCircle className="h-5 w-5" />;
      case 'Cancelled':
        return <XCircle className="h-5 w-5" />;
      default:
        return <Package className="h-5 w-5" />;
    }
  };
  // Define status progression
  const statusFlow: Order['status'][] = [
  'Payment Pending',
  'Processing',
  'Preparing Order',
  'Ready for Pickup',
  'Out for Delivery',
  'Delivered'];

  const currentStatusIndex = statusFlow.indexOf(order.status);
  const canProgress =
  currentStatusIndex < statusFlow.length - 1 && order.status !== 'Cancelled';
  const nextStatus = canProgress ? statusFlow[currentStatusIndex + 1] : null;
  const handleStatusChange = (newStatus: Order['status']) => {
    onUpdateStatus(order.id, newStatus);
  };
  const handleCancelOrder = () => {
    handleStatusChange('Cancelled');
    setShowCancelConfirm(false);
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
                    Order Details
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">{order.id}</p>
                </div>
                <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors">

                  <X className="h-6 w-6 text-gray-500" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Status Timeline */}
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Truck className="h-5 w-5 text-primary" />
                    Order Status Timeline
                  </h3>

                  <div className="relative">
                    {/* Progress Line */}
                    <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gray-300"></div>
                    <div
                    className="absolute left-6 top-8 w-0.5 bg-primary transition-all duration-500"
                    style={{
                      height:
                      order.status === 'Cancelled' ?
                      '0%' :
                      `${currentStatusIndex / (statusFlow.length - 1) * 100}%`
                    }}>
                  </div>

                    {/* Status Steps */}
                    <div className="space-y-4 relative">
                      {statusFlow.map((status, index) => {
                      const isActive =
                      index <= currentStatusIndex &&
                      order.status !== 'Cancelled';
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

                      {/* Cancelled Status (if applicable) */}
                      {order.status === 'Cancelled' &&
                    <motion.div
                      initial={{
                        opacity: 0,
                        x: -20
                      }}
                      animate={{
                        opacity: 1,
                        x: 0
                      }}
                      className="flex items-center gap-4">

                          <div className="w-12 h-12 rounded-full flex items-center justify-center border-2 bg-red-500 border-red-500 text-white shadow-lg scale-110">
                            <XCircle className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-red-600">
                              Cancelled
                            </p>
                            <p className="text-xs text-gray-600 mt-0.5">
                              Order was cancelled
                            </p>
                          </div>
                          <div className="px-3 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                            Cancelled
                          </div>
                        </motion.div>
                    }
                    </div>
                  </div>
                </div>

                {/* Status Actions */}
                {order.status !== 'Delivered' &&
              order.status !== 'Cancelled' &&
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <Package className="h-5 w-5 text-blue-600" />
                        Update Order Status
                      </h3>

                      <div className="flex flex-wrap gap-3">
                        {/* Next Status Button */}
                        {nextStatus && order.paymentStatus === 'Confirmed' &&
                  <Button
                    onClick={() => handleStatusChange(nextStatus)}
                    className="bg-primary hover:bg-primary-hover">

                            <span className="flex items-center gap-2">
                              Move to {nextStatus}
                              <ChevronRight className="h-4 w-4" />
                            </span>
                          </Button>
                  }

                        {/* Skip to Out for Delivery */}
                        {order.status === 'Processing' &&
                  <Button
                    onClick={() =>
                    handleStatusChange('Out for Delivery')
                    }
                    variant="outline"
                    className="border-orange-300 text-orange-700 hover:bg-orange-50">

                            <Truck className="h-4 w-4 mr-2" />
                            Skip to Delivery
                          </Button>
                  }

                        {/* Mark as Delivered */}
                        {(order.status === 'Out for Delivery' ||
                  order.status === 'Ready for Pickup') &&
                  <Button
                    onClick={() => handleStatusChange('Delivered')}
                    className="bg-green-600 hover:bg-green-700">

                            <CheckCircle className="h-4 w-4 mr-2" />
                            Mark as Delivered
                          </Button>
                  }

                        {/* Cancel Order */}
                        {!showCancelConfirm ?
                  <Button
                    onClick={() => setShowCancelConfirm(true)}
                    variant="outline"
                    className="border-red-300 text-red-700 hover:bg-red-50">

                            <XCircle className="h-4 w-4 mr-2" />
                            Cancel Order
                          </Button> :

                  <div className="flex items-center gap-2 p-2 bg-red-50 border border-red-200 rounded-lg">
                            <AlertTriangle className="h-4 w-4 text-red-600" />
                            <span className="text-sm text-red-800">
                              Are you sure?
                            </span>
                            <Button
                      onClick={handleCancelOrder}
                      size="sm"
                      className="bg-red-600 hover:bg-red-700">

                              Yes, Cancel
                            </Button>
                            <Button
                      onClick={() => setShowCancelConfirm(false)}
                      size="sm"
                      variant="outline">

                              No
                            </Button>
                          </div>
                  }
                      </div>

                      {order.paymentStatus === 'Pending' &&
                <p className="text-xs text-amber-700 mt-3 flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4" />
                          Payment must be confirmed before progressing order
                          status
                        </p>
                }
                    </div>
              }

                {/* Payment Confirmation Alert */}
                {order.paymentStatus === 'Pending' &&
              order.paymentMethod === 'whatsapp' &&
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <MessageCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-amber-900 mb-2">
                            Awaiting Bank Transfer Confirmation
                          </p>
                          <p className="text-sm text-amber-800 mb-3">
                            Customer has been instructed to send payment proof
                            via WhatsApp. Verify the payment and confirm below.
                          </p>
                          <Button
                      onClick={() => onConfirmPayment(order.id)}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700">

                            <CheckCircle className="h-4 w-4 mr-2" />
                            Confirm Payment Received
                          </Button>
                        </div>
                      </div>
                    </div>
              }

                {/* Status & Payment Badges */}
                <div className="flex flex-wrap gap-3">
                  <span
                  className={`px-4 py-2 rounded-lg text-sm font-medium border ${getStatusColor(order.status)}`}>

                    {order.status}
                  </span>
                  <span
                  className={`px-4 py-2 rounded-lg text-sm font-medium border ${getPaymentStatusColor(order.paymentStatus)}`}>

                    Payment: {order.paymentStatus}
                  </span>
                  <span className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-800 border border-gray-200">
                    {order.paymentMethod === 'payhere' ?
                  'Card Payment' :
                  'Bank Transfer'}
                  </span>
                </div>

                {/* Customer Information */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-3">
                    <User className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold text-gray-900">
                      Customer Information
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-gray-600">Name</p>
                      <p className="font-medium text-gray-900">
                        {order.customerName}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600">Phone</p>
                      <p className="font-medium text-gray-900">{order.phone}</p>
                    </div>
                    <div className="sm:col-span-2">
                      <p className="text-gray-600">Email</p>
                      <p className="font-medium text-gray-900">{order.email}</p>
                    </div>
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold text-gray-900">
                      Delivery Address
                    </h3>
                  </div>
                  <div className="text-sm">
                    <p className="text-gray-900">{order.address}</p>
                    <p className="text-gray-900">
                      {order.city}, {order.district}
                    </p>
                    {order.notes &&
                  <div className="mt-2 pt-2 border-t border-gray-200">
                        <p className="text-gray-600">Notes:</p>
                        <p className="text-gray-900">{order.notes}</p>
                      </div>
                  }
                  </div>
                </div>

                {/* Order Items */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Package className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold text-gray-900">Order Items</h3>
                  </div>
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
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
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

                {/* Order Date */}
                <div className="text-sm text-gray-600">
                  <p>Order placed: {new Date(order.date).toLocaleString()}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}