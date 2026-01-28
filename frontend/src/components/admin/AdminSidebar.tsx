import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Truck,
  Layout,
  LogOut,
  Menu,
  X } from
'lucide-react';
export function AdminSidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const navigation = [
  {
    name: 'Dashboard',
    href: '/admin/dashboard',
    icon: LayoutDashboard
  },
  {
    name: 'Products',
    href: '/admin/products',
    icon: Package
  },
  {
    name: 'Orders',
    href: '/admin/orders',
    icon: ShoppingCart
  },
  {
    name: 'Delivery',
    href: '/admin/delivery',
    icon: Truck
  },
  {
    name: 'Homepage',
    href: '/admin/homepage',
    icon: Layout
  }];

  const isActive = (path: string) => location.pathname === path;
  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-dark text-white shadow-lg"
        onClick={() => setIsOpen(!isOpen)}>

        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Sidebar Overlay */}
      {isOpen &&
      <div
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={() => setIsOpen(false)} />

      }

      {/* Sidebar */}
      <aside
        className={`
        fixed top-0 left-0 z-40 h-screen w-64 bg-dark text-white transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>

        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-gray-800">
            <div className="flex items-center gap-2">
              <div className="bg-primary text-white font-bold text-xl p-1 rounded-sm">
                NMF
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-none">MALLIKA</span>
                <span className="text-xs text-gray-400 tracking-wider">
                  ADMIN PANEL
                </span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive(item.href) ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>

                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>);

            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-800">
            <Link
              to="/"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">

              <LogOut className="h-5 w-5" />
              <span className="font-medium">Exit to Store</span>
            </Link>
          </div>
        </div>
      </aside>
    </>);

}