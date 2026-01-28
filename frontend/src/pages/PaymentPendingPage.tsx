import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Clock,
  CheckCircle,
  MessageCircle,
  Phone,
  Mail,
  AlertCircle,
  ArrowLeft,
  Copy,
  Check } from
'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { Button } from '../components/ui/Button';
export function PaymentPendingPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');
  const { getOrderById } = useAdmin();
  const [order, setOrder] = useState(getOrderById(orderId || ''));
  const [copied, setCopied] = useState(false);
  // Poll for order status updates
  useEffect(() => {
    if (!orderId) {
      navigate('/');
      return;
    }
    const interval = setInterval(() => {
      const updatedOrder = getOrderById(orderId);
      if (updatedOrder) {
        setOrder(updatedOrder);
        // If payment confirmed, redirect to success page
        if (updatedOrder.paymentStatus === 'Confirmed') {
          navigate(`/order-success?orderId=${orderId}`);
        }
      }
    }, 3000); // Check every 3 seconds
    return () => clearInterval(interval);
  }, [orderId, getOrderById, navigate]);
  if (!order) {
    navigate('/');
    return null;
  }
  const bankDetails = {
    bank: 'Commercial Bank',
    accountName: 'Mallika Furniture Store',
    accountNumber: '1234567890',
    branch: 'Pannala Branch'
  };
  const handleCopyAccount = () => {
    navigator.clipboard.writeText(bankDetails.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-3xl mx-auto"
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.5
        }}>

        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            delay: 0.2
          }}>

          <div className="inline-block relative mb-6">
            <motion.div
              className="absolute inset-0 bg-amber-400 rounded-full blur-2xl opacity-30"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }} />

            <Clock
              className="h-24 w-24 text-amber-500 relative z-10"
              strokeWidth={1.5} />

          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Payment Pending
          </h1>
          <p className="text-lg text-gray-600">
            Your order is waiting for payment confirmation
          </p>
        </motion.div>

        {/* Order Details Card */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-6"
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.3
          }}>

          <div className="bg-gradient-to-r from-amber-500 to-yellow-500 px-6 py-4">
            <div className="flex items-center justify-between text-white">
              <div>
                <p className="text-sm opacity-90">Order Number</p>
                <p className="text-2xl font-bold">{order.id}</p>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-90">Total Amount</p>
                <p className="text-2xl font-bold">
                  LKR {order.total.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg mb-6">
              <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0" />
              <p className="text-sm text-amber-800">
                <strong>Action Required:</strong> Please complete your bank
                transfer and notify us via WhatsApp to confirm your order.
              </p>
            </div>

            {/* Bank Details */}
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <svg
                    className="h-4 w-4 text-primary"
                    fill="currentColor"
                    viewBox="0 0 20 20">

                    <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                    <path
                      fillRule="evenodd"
                      d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"
                      clipRule="evenodd" />

                  </svg>
                </div>
                Bank Transfer Details
              </h3>

              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Bank Name</span>
                  <span className="font-semibold text-gray-900">
                    {bankDetails.bank}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Account Name</span>
                  <span className="font-semibold text-gray-900">
                    {bankDetails.accountName}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Account Number</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-gray-900">
                      {bankDetails.accountNumber}
                    </span>
                    <button
                      onClick={handleCopyAccount}
                      className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                      title="Copy account number">

                      {copied ?
                      <Check className="h-4 w-4 text-green-600" /> :

                      <Copy className="h-4 w-4 text-gray-600" />
                      }
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Branch</span>
                  <span className="font-semibold text-gray-900">
                    {bankDetails.branch}
                  </span>
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Next Steps:
              </h3>
              <ol className="space-y-3">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    1
                  </span>
                  <span className="text-gray-700">
                    Transfer <strong>LKR {order.total.toLocaleString()}</strong>{' '}
                    to the bank account above
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    2
                  </span>
                  <span className="text-gray-700">
                    Take a screenshot or photo of your payment receipt
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    3
                  </span>
                  <span className="text-gray-700">
                    Send the receipt via WhatsApp with your order number:{' '}
                    <strong>{order.id}</strong>
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    4
                  </span>
                  <span className="text-gray-700">
                    We'll confirm your payment and start processing your order
                  </span>
                </li>
              </ol>
            </div>

            {/* Contact Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={`https://wa.me/94771234567?text=Payment%20confirmation%20for%20order%20${order.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors">

                <MessageCircle className="h-5 w-5" />
                Send Payment Proof
              </a>
              <a
                href="tel:+94771234567"
                className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-lg font-medium transition-colors">

                <Phone className="h-5 w-5" />
                Call Us
              </a>
            </div>
          </div>
        </motion.div>

        {/* Status Check */}
        <motion.div
          className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 0.5
          }}>

          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <motion.div
                animate={{
                  rotate: 360
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'linear'
                }}>

                <Clock className="h-5 w-5 text-blue-600" />
              </motion.div>
            </div>
            <div className="text-sm text-blue-800">
              <p className="font-semibold mb-1">Checking payment status...</p>
              <p>
                This page will automatically update once your payment is
                confirmed by our team.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Back Button */}
        <motion.div
          className="text-center"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 0.6
          }}>

          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary transition-colors">

            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </button>
        </motion.div>
      </motion.div>
    </div>);

}