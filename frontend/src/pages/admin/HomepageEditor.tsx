import React, { useState } from 'react';
import { Save, Layout } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Button } from '../../components/ui/Button';
import { useAdmin } from '../../context/AdminContext';
export function HomepageEditor() {
  const { products, featuredDealId, updateFeaturedDeal } = useAdmin();
  const [selectedId, setSelectedId] = useState(featuredDealId);
  const [isSaved, setIsSaved] = useState(false);
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateFeaturedDeal(selectedId);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };
  const selectedProduct = products.find((p) => p.id === selectedId);
  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Homepage Editor
        </h1>
        <p className="text-gray-500">
          Customize the main appearance of your store.
        </p>
      </div>

      <div className="max-w-2xl">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
              <Layout className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Featured Deal Configuration
              </h2>
              <p className="text-sm text-gray-500">
                Choose which product appears in the "This Week's Special"
                section.
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Featured Product
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}>

                {products.map((p) =>
                <option key={p.id} value={p.id}>
                    {p.name} - LKR {p.price.toLocaleString()}
                  </option>
                )}
              </select>
            </div>

            {selectedProduct &&
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 flex gap-4 items-center">
                <div className="h-20 w-20 bg-white rounded-md overflow-hidden flex-shrink-0 border border-gray-200">
                  <img
                  src={selectedProduct.image}
                  alt=""
                  className="h-full w-full object-cover" />

                </div>
                <div>
                  <p className="font-bold text-gray-900">
                    {selectedProduct.name}
                  </p>
                  <p className="text-primary font-medium">
                    LKR {selectedProduct.price.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    This product will be highlighted on the homepage.
                  </p>
                </div>
              </div>
            }

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              {isSaved ?
              <span className="text-green-600 text-sm font-medium flex items-center gap-2">
                  ✅ Homepage updated successfully!
                </span> :

              <span></span>
              }
              <Button type="submit">
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>);

}