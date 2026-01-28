import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ShoppingCart,
  Phone,
  Search,
  User,
  LogOut,
  UserCircle,
  Crown,
  Sparkles } from
'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../ui/Badge';
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { itemCount, setIsCartOpen, total } = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const navigation = [
  {
    name: 'Home',
    href: '/'
  },
  {
    name: 'Shop',
    href: '/shop'
  },
  {
    name: 'Promotions',
    href: '/promotions'
  },
  {
    name: 'About Us',
    href: '/about'
  },
  {
    name: 'Contact',
    href: '/contact'
  }];

  const isActive = (path: string) => location.pathname === path;
  return (
    <header className="bg-white sticky top-0 z-30 shadow-sm">
      {/* Top Bar */}
      <div className="bg-primary text-white py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <p className="hidden sm:block">Trusted in Pannala for generations</p>
          <div className="flex items-center gap-4 flex-1 sm:flex-initial justify-between sm:justify-end">
            <a
              href="tel:+94771234567"
              className="flex items-center gap-1 hover:text-accent transition-colors">

              <Phone className="h-3 w-3" />
              <span className="hidden sm:inline">+94 77 123 4567</span>
              <span className="sm:hidden">Call Us</span>
            </a>
            <span className="w-px h-3 bg-white/30 hidden sm:block"></span>
            <span className="hidden md:inline">
              Open 7 Days: 9:00 AM - 7:00 PM
            </span>
            <span className="w-px h-3 bg-white/30"></span>
            <Link to="/my-profile">
              <motion.div
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 text-white hover:from-amber-500 hover:to-yellow-600 transition-all shadow-md hover:shadow-lg"
                whileHover={{
                  scale: 1.05
                }}
                whileTap={{
                  scale: 0.95
                }}>

                <Crown className="h-3.5 w-3.5" />
                <span className="font-semibold text-xs">Join Elite Club</span>
                <Sparkles className="h-3 w-3" />
              </motion.div>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="w-full py-4 flex items-center justify-between border-b border-gray-100 lg:border-none">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary text-white font-bold text-xl p-2 rounded-sm">
                NMF
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-gray-900 text-lg leading-none">
                  NEW <span className="text-yellow-500">M</span>ALLIKA
                </span>
                <span className="text-xs text-gray-500 tracking-wider">
                  FURNITURE & ELECTONICS
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((link) =>
            <Link
              key={link.name}
              to={link.href}
              className={`text-base font-medium transition-colors ${isActive(link.href) ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>

                {link.name}
              </Link>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Account Icon with Dropdown */}
            {isAuthenticated ?
            <div className="relative group">
                <button className="p-2 text-gray-600 hover:text-primary relative flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <span className="hidden md:block text-sm font-medium text-gray-700">
                    {user?.name || 'Account'}
                  </span>
                </button>
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  <div className="p-3 border-b border-gray-100">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {user?.email}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Customer Account
                    </p>
                  </div>
                  <div className="py-2">
                    <Link
                    to="/my-profile"
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">

                      <UserCircle className="h-4 w-4" />
                      My Profile
                    </Link>
                    <button
                    onClick={logout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">

                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                </div>
              </div> :

            <Link
              to="/my-account"
              className="p-2 text-gray-600 hover:text-primary">

                <User className="h-6 w-6" />
              </Link>
            }

            {/* Cart Icon with Total */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="group flex items-center gap-2 p-2 text-gray-600 hover:text-primary relative">

              <ShoppingCart className="h-6 w-6" aria-hidden="true" />
              {itemCount > 0 &&
              <>
                  <Badge
                  variant="danger"
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0">

                    {itemCount}
                  </Badge>
                  <span className="hidden md:block text-sm font-medium">
                    LKR {total.toLocaleString()}
                  </span>
                </>
              }
              <span className="sr-only">items in cart, view bag</span>
            </button>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                type="button"
                className="bg-white p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
                onClick={() => setIsMenuOpen(!isMenuOpen)}>

                <span className="sr-only">Open menu</span>
                {isMenuOpen ?
                <X className="h-6 w-6" aria-hidden="true" /> :

                <Menu className="h-6 w-6" aria-hidden="true" />
                }
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen &&
        <div className="lg:hidden py-4 space-y-1 border-t border-gray-200">
            {navigation.map((link) =>
          <Link
            key={link.name}
            to={link.href}
            className={`block px-3 py-2 rounded-md text-base font-medium ${isActive(link.href) ? 'bg-primary/10 text-primary' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'}`}
            onClick={() => setIsMenuOpen(false)}>

                {link.name}
              </Link>
          )}
            {isAuthenticated &&
          <>
                <div className="border-t border-gray-200 my-2"></div>
                <Link
              to="/my-profile"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
              onClick={() => setIsMenuOpen(false)}>

                  My Profile
                </Link>
                <button
              onClick={() => {
                logout();
                setIsMenuOpen(false);
              }}
              className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">

                  Logout
                </button>
              </>
          }
            <div className="mt-4 pt-4 border-t border-gray-200 px-3">
              <p className="text-sm text-gray-500 mb-2">Contact Us</p>
              <a
              href="tel:+94771234567"
              className="flex items-center gap-2 text-gray-900 font-medium">

                <Phone className="h-4 w-4" />
                +94 77 123 4567
              </a>
            </div>
          </div>
        }
      </nav>
    </header>);

}