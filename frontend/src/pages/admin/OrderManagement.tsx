import React, { useEffect, useState } from 'react';
import { Eye, CheckCircle, AlertCircle } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import { OrderDetailsModal } from '../../components/admin/OrderDetailsModal';
import { Order } from '../../types';
export function OrderManagement() {
  const { orders, confirmPayment, updateOrderStatus } = useAdmin();
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Get the current order from orders array (real-time updates)
  const selectedOrder = selectedOrderId ?
  orders.find((o) => o.id === selectedOrderId) || null :
  null;
  const handleViewOrder = (order: Order) => {
    setSelectedOrderId(order.id);
    setIsModalOpen(true);
  };
  const handleConfirmPayment = (orderId: string) => {
    confirmPayment(orderId);
    // Order will update automatically through selectedOrder
  };
  const handleUpdateStatus = (orderId: string, status: Order['status']) => {
    updateOrderStatus(orderId, status);
    // Order will update automatically through selectedOrder
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Delay clearing selectedOrderId to allow exit animation
    setTimeout(() => setSelectedOrderId(null), 300);
  };
  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Payment Pending':
        return 'bg-amber-100 text-amber-800';
      case 'Processing':
        return 'bg-blue-100 text-blue-800';
      case 'Preparing Order':
        return 'bg-indigo-100 text-indigo-800';
      case 'Ready for Pickup':
        return 'bg-purple-100 text-purple-800';
      case 'Out for Delivery':
        return 'bg-orange-100 text-orange-800';
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  const getPaymentStatusIcon = (order: Order) => {
    if (
    order.paymentStatus === 'Pending' &&
    order.paymentMethod === 'whatsapp')
    {
      return <AlertCircle className="h-4 w-4 text-amber-600" />;
    }
    if (order.paymentStatus === 'Confirmed') {
      return <CheckCircle className="h-4 w-4 text-green-600" />;
    }
    return null;
  };
  const pendingPaymentOrders = orders.filter(
    (o) => o.paymentStatus === 'Pending'
  );
  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Order Management
        </h1>
        <p className="text-gray-500">View and manage customer orders.</p>
      </div>

      {pendingPaymentOrders.length > 0 &&
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-amber-900 mb-1">
                {pendingPaymentOrders.length} Order
                {pendingPaymentOrders.length > 1 ? 's' : ''} Awaiting Payment
                Confirmation
              </p>
              <p className="text-sm text-amber-800">
                These orders require manual payment verification. Click "View"
                to confirm payments.
              </p>
            </div>
          </div>
        </div>
      }

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Items</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) =>
              <tr
                key={order.id}
                className="hover:bg-gray-50 transition-colors">

                  <td className="px-6 py-4 font-medium text-gray-900">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {order.customerName}
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {new Date(order.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {order.items.length} items
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">
                    LKR {order.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getPaymentStatusIcon(order)}
                      <span className="text-xs text-gray-600">
                        {order.paymentMethod === 'payhere' ? 'Card' : 'Bank'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>

                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                    onClick={() => handleViewOrder(order)}
                    className="text-primary hover:text-primary-hover font-medium text-xs flex items-center justify-end gap-1 ml-auto">

                      <Eye className="h-3 w-3" /> View
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {orders.length === 0 &&
        <div className="p-12 text-center text-gray-500">No orders found.</div>
        }
      </div>

      <OrderDetailsModal
        order={selectedOrder}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onConfirmPayment={handleConfirmPayment}
        onUpdateStatus={handleUpdateStatus} />

    </AdminLayout>);

}