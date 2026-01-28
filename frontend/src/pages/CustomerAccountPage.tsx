import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Truck, Zap, Shield, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';

export function CustomerAccountPage() {
  const navigate = useNavigate();
  const { login, register, isAuthenticated } = useAuth();

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Register form state
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [acceptUpdates, setAcceptUpdates] = useState(false);
  const [registerError, setRegisterError] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/my-profile');
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);
    const success = await login(loginEmail, loginPassword);
    if (success) {
      navigate('/my-profile');
    } else {
      setLoginError('Invalid email or password. Please try again.');
    }
    setIsLoggingIn(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterError('');
    setIsRegistering(true);

    if (registerPassword.length < 6) {
      setRegisterError('Password must be at least 6 characters long.');
      setIsRegistering(false);
      return;
    }

    const success = await register(registerEmail, registerPassword);
    if (success) {
      navigate('/my-profile');
    } else {
      setRegisterError('An account with this email already exists.');
    }
    setIsRegistering(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* ✅ ADDED: Back to Home Button */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center text-gray-600 hover:text-primary transition-colors font-medium"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <div className="bg-primary text-white font-bold text-2xl p-2 rounded-sm">
              NMF
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-gray-900 text-2xl leading-none">
                MALLIKA
              </span>
              <span className="text-xs text-gray-500 tracking-wider">
                FURNITURE STORE
              </span>
            </div>
          </motion.div>
          <motion.h1
            className="text-3xl font-bold text-gray-900"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            My Account
          </motion.h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Login Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Welcome Back!
            </h2>
            <p className="text-gray-600 mb-8">
              Sign in to track your furniture delivery and view past orders.
            </p>

            <form onSubmit={handleLogin} className="space-y-6">
              <Input
                label="Username or Email Address"
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
                placeholder="your@email.com"
              />

              <div className="relative">
                <Input
                  label="Password"
                  type={showLoginPassword ? 'text' : 'password'}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                  className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
                >
                  {showLoginPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>

              {loginError && (
                <motion.p
                  className="text-danger text-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {loginError}
                </motion.p>
              )}

              <Button type="submit" fullWidth disabled={isLoggingIn}>
                {isLoggingIn ? 'Logging in...' : 'Log In'}
              </Button>

              <div className="text-center">
                <button
                  type="button"
                  className="text-primary text-sm hover:underline"
                >
                  Forgot your password?
                </button>
              </div>
            </form>
          </motion.div>

          {/* Register Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Create an Account
            </h2>
            <p className="text-gray-600 mb-8">
              Registering makes checkout faster and helps you track your
              warranty status.
            </p>

            <form onSubmit={handleRegister} className="space-y-6">
              <Input
                label="Email Address"
                type="email"
                value={registerEmail}
                onChange={(e) => setRegisterEmail(e.target.value)}
                required
                placeholder="your@email.com"
              />

              <div className="relative">
                <Input
                  label="Create Password"
                  type={showRegisterPassword ? 'text' : 'password'}
                  value={registerPassword}
                  onChange={(e) => setRegisterPassword(e.target.value)}
                  required
                  placeholder="At least 6 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                  className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
                >
                  {showRegisterPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>

              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptUpdates}
                  onChange={(e) => setAcceptUpdates(e.target.checked)}
                  className="mt-1 h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <span className="text-sm text-gray-600">
                  Yes, send me updates on new arrivals and discount offers.
                </span>
              </label>

              {registerError && (
                <motion.p
                  className="text-danger text-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {registerError}
                </motion.p>
              )}

              <Button
                type="submit"
                fullWidth
                variant="accent"
                disabled={isRegistering}
              >
                {isRegistering ? 'Creating Account...' : 'Register'}
              </Button>
            </form>
          </motion.div>
        </div>

        {/* Why Register Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="bg-gray-50 rounded-2xl p-8"
        >
          <h3 className="text-xl font-bold text-gray-900 text-center mb-8">
            Why Register?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="text-center"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Track Orders</h4>
              <p className="text-gray-600 text-sm">
                See exactly when your sofa will arrive.
              </p>
            </motion.div>

            <motion.div
              className="text-center"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Fast Checkout</h4>
              <p className="text-gray-600 text-sm">
                Save your address for next time.
              </p>
            </motion.div>

            <motion.div
              className="text-center"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Warranty Records</h4>
              <p className="text-gray-600 text-sm">
                Keep a digital record of your purchase.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}