import React from 'react';
import { AdminSidebar } from './AdminSidebar';
import { motion } from 'framer-motion';
interface AdminLayoutProps {
  children: React.ReactNode;
}
export function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-100">
      <AdminSidebar />

      <div className="lg:ml-64 min-h-screen flex flex-col">
        <motion.main
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.4
          }}
          className="flex-1 p-4 sm:p-8">

          {children}
        </motion.main>

        <footer className="bg-white border-t border-gray-200 py-4 px-8 text-center text-sm text-gray-500">
          Mallika Furniture Store Manager &copy; {new Date().getFullYear()}
        </footer>
      </div>
    </div>);

}