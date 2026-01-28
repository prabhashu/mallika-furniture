import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, AlertTriangle } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { ProductForm } from '../../components/admin/ProductForm';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAdmin } from '../../context/AdminContext';
import { Product } from '../../types';
export function ProductManagement() {
  const { products, addProduct, updateProduct, deleteProduct } = useAdmin();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const filteredProducts = products.filter(
    (p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const handleAdd = (data: Omit<Product, 'id'>) => {
    addProduct(data);
    setIsFormOpen(false);
  };
  const handleUpdate = (data: Omit<Product, 'id'>) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, data);
      setEditingProduct(null);
      setIsFormOpen(false);
    }
  };
  const handleDelete = (id: string) => {
    deleteProduct(id);
    setDeleteConfirm(null);
  };
  return (
    <AdminLayout>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Product Management</h1>
        <Button
          onClick={() => {
            setEditingProduct(null);
            setIsFormOpen(true);
          }}>

          <Plus className="h-4 w-4 mr-2" />
          Add New Product
        </Button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            placeholder="Search products..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)} />

        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map((product) =>
              <tr
                key={product.id}
                className="hover:bg-gray-50 transition-colors">

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                        <img
                        src={product.image}
                        alt=""
                        className="h-full w-full object-cover" />

                      </div>
                      <span className="font-medium text-gray-900">
                        {product.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {product.category}{' '}
                    <span className="text-gray-400">
                      / {product.subCategory}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">
                    LKR {product.price.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${(product.stock || 0) < 5 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>

                      {product.stock || 0} in stock
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                      onClick={() => {
                        setEditingProduct(product);
                        setIsFormOpen(true);
                      }}
                      className="p-2 text-gray-400 hover:text-primary hover:bg-blue-50 rounded-lg transition-colors">

                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                      onClick={() => setDeleteConfirm(product.id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">

                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 &&
        <div className="p-12 text-center text-gray-500">
            No products found matching your search.
          </div>
        }
      </div>

      {/* Product Form Modal */}
      {isFormOpen &&
      <ProductForm
        initialData={editingProduct || undefined}
        onSubmit={editingProduct ? handleUpdate : handleAdd}
        onCancel={() => {
          setIsFormOpen(false);
          setEditingProduct(null);
        }} />

      }

      {/* Delete Confirmation Modal */}
      {deleteConfirm &&
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 text-center">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Delete Product?
            </h3>
            <p className="text-gray-500 mb-6">
              Are you sure you want to delete this product? This action cannot
              be undone.
            </p>
            <div className="flex justify-center gap-3">
              <Button variant="outline" onClick={() => setDeleteConfirm(null)}>
                Cancel
              </Button>
              <Button
              variant="danger"
              onClick={() => handleDelete(deleteConfirm)}>

                Delete Product
              </Button>
            </div>
          </div>
        </div>
      }
    </AdminLayout>);

}