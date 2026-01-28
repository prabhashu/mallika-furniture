import React from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  ShoppingCart,
  Truck,
  Layout,
  DollarSign,
  AlertTriangle,
  Activity } from
'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { StatCard } from '../../components/admin/StatCard';
import { WebCoreEXBranding } from '../../components/admin/WebCoreEXBranding';
import { useAdmin } from '../../context/AdminContext';

export function AdminDashboard() {
  const { products, orders } = useAdmin();

  // ✅ 1. Calculate Low Stock (Same as before)
  const lowStockItems = products.filter((p) => (p.stock || 0) < 2);

  // ✅ 2. Calculate Orders Processing (Dynamic)
  // Counts any order that is active (not pending payment, delivered, or cancelled)
  const processingCount = orders.filter((o) => 
    ['Processing', 'Preparing Order', 'Ready for Pickup', 'Out for Delivery'].includes(o.status)
  ).length;

  // ✅ 3. Calculate Total Sales This Month (Dynamic)
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const monthlySales = orders
    .filter((o) => {
      const orderDate = new Date(o.date);
      // Check if order is from this month & year
      const isThisMonth = 
        orderDate.getMonth() === currentMonth && 
        orderDate.getFullYear() === currentYear;
      
      // Only count valid sales (Paid/Confirmed, not Cancelled)
      const isValidSale = 
        o.status !== 'Cancelled' && 
        o.status !== 'Payment Pending';

      return isThisMonth && isValidSale;
    })
    .reduce((sum, order) => sum + order.total, 0);

  return (
    <AdminLayout>
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Ayubowan! Welcome to the Mallika Furniture Digital HQ.
        </h1>
        <div className="flex flex-wrap gap-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
            ✅ System Operational
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
            🟢 Payments Active (PayHere)
          </span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <Link
          to="/admin/products"
          className="group bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all hover:-translate-y-1">

          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <Package className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">
            Add New Product
          </h3>
          <p className="text-sm text-gray-500">
            Upload a new Sofa, Fridge, or TV.
          </p>
        </Link>

        <Link
          to="/admin/orders"
          className="group bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all hover:-translate-y-1">

          <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-yellow-500 group-hover:text-white transition-colors">
            <ShoppingCart className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">View Orders</h3>
          <p className="text-sm text-gray-500">
            Check new customer orders & payments.
          </p>
        </Link>

        <Link
          to="/admin/delivery"
          className="group bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all hover:-translate-y-1">

          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors">
            <Truck className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">
            Delivery Settings
          </h3>
          <p className="text-sm text-gray-500">
            Update the 'Price Per KM' for delivery.
          </p>
        </Link>

        <Link
          to="/admin/homepage"
          className="group bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all hover:-translate-y-1">

          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors">
            <Layout className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">
            Edit Homepage
          </h3>
          <p className="text-sm text-gray-500">
            Change the main banners or "Featured Deal".
          </p>
        </Link>
      </div>

      {/* Live Shop Reports */}
      <h2 className="text-xl font-bold text-gray-900 mb-6">
        Live Shop Reports
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatCard
          title="Total Sales This Month"
          value={`LKR ${monthlySales.toLocaleString()}`} // ✅ NOW DYNAMIC
          icon={DollarSign}
          color="green" />

        <StatCard
          title="Orders Processing"
          value={processingCount} // ✅ NOW DYNAMIC
          icon={Activity}
          color="blue" />

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">
                Low Stock Alert
              </p>
              <h3 className="text-2xl font-bold text-gray-900">
                {lowStockItems.length} Items
              </h3>
            </div>
            <div className="p-3 rounded-lg bg-red-50 text-red-600">
              <AlertTriangle className="h-6 w-6" />
            </div>
          </div>
          {lowStockItems.length > 0 ?
          <ul className="space-y-2">
              {lowStockItems.slice(0, 3).map((item) =>
            <li
              key={item.id}
              className="text-sm text-gray-600 flex justify-between">

                  <span className="truncate pr-2">{item.name}</span>
                  <span className="font-medium text-red-600">
                    {item.stock || 0} left
                  </span>
                </li>
            )}
              {lowStockItems.length > 3 &&
            <li className="text-xs text-gray-400 pt-1">
                  And {lowStockItems.length - 3} more...
                </li>
            }
            </ul> :

          <p className="text-sm text-green-600">Stock levels are healthy.</p>
          }
        </div>
      </div>

      {/* Help & Support */}
      <WebCoreEXBranding />
    </AdminLayout>);
}