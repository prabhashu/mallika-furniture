import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Crown,
  Check,
  Loader2,
  Sparkles,
  Truck,
  Zap,
  Gift } from
'lucide-react';
import { Button } from './ui/Button';
interface MembershipModalProps {
  isOpen: boolean;
  onClose: () => void;
  onActivate: () => Promise<boolean>;
  isAuthenticated: boolean;
  onLoginClick: () => void;
}
export function MembershipModal({
  isOpen,
  onClose,
  onActivate,
  isAuthenticated,
  onLoginClick
}: MembershipModalProps) {
  const [isActivating, setIsActivating] = useState(false);
  const [activationSuccess, setActivationSuccess] = useState(false);
  const handleActivate = async () => {
    setIsActivating(true);
    const success = await onActivate();
    setIsActivating(false);
    if (success) {
      setActivationSuccess(true);
      setTimeout(() => {
        onClose();
        setActivationSuccess(false);
      }, 2000);
    }
  };
  const benefits = [
  {
    icon: Truck,
    title: 'FREE Delivery',
    description:
    'Unlimited free delivery on all orders, anywhere in Sri Lanka',
    highlight: true
  },
  {
    icon: Zap,
    title: 'Priority Processing',
    description: 'Your orders are processed first and shipped faster'
  },
  {
    icon: Gift,
    title: 'Exclusive Deals',
    description: 'Access to member-only discounts and early product launches'
  },
  {
    icon: Sparkles,
    title: 'Premium Support',
    description: 'Dedicated customer support line for members'
  }];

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
          className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" />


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

            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="relative bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 px-6 py-8 text-white">
                <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors">

                  <X className="h-5 w-5" />
                </button>

                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Crown className="h-7 w-7" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold">Premium Membership</h2>
                    <p className="text-amber-100 text-sm">
                      Unlock exclusive benefits
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                {activationSuccess ?
              <motion.div
                initial={{
                  scale: 0.8,
                  opacity: 0
                }}
                animate={{
                  scale: 1,
                  opacity: 1
                }}
                className="text-center py-8">

                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="h-10 w-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      Welcome to Premium!
                    </h3>
                    <p className="text-gray-600">
                      Your membership has been activated successfully
                    </p>
                  </motion.div> :

              <>
                    {/* Benefits Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      {benefits.map((benefit, index) =>
                  <motion.div
                    key={benefit.title}
                    initial={{
                      opacity: 0,
                      y: 20
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    transition={{
                      delay: index * 0.1
                    }}
                    className={`p-4 rounded-xl border-2 ${benefit.highlight ? 'bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-300' : 'bg-gray-50 border-gray-200'}`}>

                          <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${benefit.highlight ? 'bg-amber-400 text-white' : 'bg-white text-primary'}`}>

                            <benefit.icon className="h-5 w-5" />
                          </div>
                          <h3 className="font-semibold text-gray-900 mb-1">
                            {benefit.title}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {benefit.description}
                          </p>
                        </motion.div>
                  )}
                    </div>

                    {/* Pricing */}
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 mb-6 border border-gray-200">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">
                            Membership Fee
                          </p>
                          <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold text-gray-900">
                              FREE
                            </span>
                            <span className="text-sm text-gray-500 line-through">
                              LKR 2,999/year
                            </span>
                          </div>
                        </div>
                        <div className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                          Limited Time Offer
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">
                        Join now and get your first year absolutely free! Save
                        on delivery costs from your very first order.
                      </p>
                    </div>

                    {/* Action Buttons */}
                    {isAuthenticated ?
                <Button
                  onClick={handleActivate}
                  disabled={isActivating}
                  fullWidth
                  size="lg"
                  className="bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 text-white font-semibold">

                        {isActivating ?
                  <span className="flex items-center justify-center gap-2">
                            <Loader2 className="h-5 w-5 animate-spin" />
                            Activating Membership...
                          </span> :

                  <span className="flex items-center justify-center gap-2">
                            <Crown className="h-5 w-5" />
                            Activate Premium Membership
                          </span>
                  }
                      </Button> :

                <div className="space-y-3">
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-center">
                          <p className="text-sm text-blue-800 mb-3">
                            Please login or create an account to activate
                            membership
                          </p>
                          <Button
                      onClick={() => {
                        onClose();
                        onLoginClick();
                      }}
                      fullWidth
                      className="bg-blue-600 hover:bg-blue-700">

                            Login / Sign Up
                          </Button>
                        </div>
                      </div>
                }

                    <p className="text-xs text-center text-gray-500 mt-4">
                      By activating, you agree to our membership terms and
                      conditions
                    </p>
                  </>
              }
              </div>
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}