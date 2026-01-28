import React, { useEffect, useState } from 'react';
import { X, Sparkles, Flame } from 'lucide-react'; // ✅ Added Icons
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';
import { Product } from '../../types';
import { categories } from '../../data/categories';

interface ProductFormProps {
  initialData?: Product;
  onSubmit: (data: Omit<Product, 'id'>) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export function ProductForm({
  initialData,
  onSubmit,
  onCancel,
  isSubmitting = false
}: ProductFormProps) {
  // ✅ ADDED: isNew and isHot to state
  const [formData, setFormData] = useState<Omit<Product, 'id'>>({
    name: '',
    price: 0,
    category: 'Furniture',
    subCategory: 'Living Room',
    description: '',
    image: '',
    stock: 10,
    isNew: false, // Default false
    isHot: false, // Default false
    ...initialData
  });

  const [selectedCategory, setSelectedCategory] = useState(formData.category);

  useEffect(() => {
    setSelectedCategory(formData.category);
  }, [formData.category]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const currentCategoryObj = categories.find((c) => c.name === selectedCategory);
  const subCategories = currentCategoryObj ?
  currentCategoryObj.subCategories :
  [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">
            {initialData ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600">

            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Input
                label="Product Name"
                value={formData.name}
                onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value
                })
                }
                required
                placeholder="e.g. Luxury Teak Sofa" />

            </div>

            <div>
              <Input
                label="Price (LKR)"
                type="number"
                value={formData.price}
                onChange={(e) =>
                setFormData({
                  ...formData,
                  price: Number(e.target.value)
                })
                }
                required
                min="0" />

            </div>

            <div>
              <Input
                label="Stock Quantity"
                type="number"
                value={formData.stock || 0}
                onChange={(e) =>
                setFormData({
                  ...formData,
                  stock: Number(e.target.value)
                })
                }
                required
                min="0" />

            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                value={formData.category}
                onChange={(e) => {
                  const newCat = e.target.value;
                  setFormData({
                    ...formData,
                    category: newCat,
                    subCategory:
                    categories.find((c) => c.name === newCat)?.
                    subCategories[0] || ''
                  });
                }}>

                {categories.map((c) =>
                <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                )}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sub Category
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                value={formData.subCategory}
                onChange={(e) =>
                setFormData({
                  ...formData,
                  subCategory: e.target.value
                })
                }>

                {subCategories.map((sub) =>
                <option key={sub} value={sub}>
                    {sub}
                  </option>
                )}
              </select>
            </div>

            {/* ✅ NEW: Feature Checkboxes */}
            <div className="md:col-span-2 flex gap-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isNew || false}
                  onChange={(e) =>
                  setFormData({ ...formData, isNew: e.target.checked })
                  }
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="flex items-center gap-1.5 font-medium text-gray-700">
                  <Sparkles className="h-4 w-4 text-blue-500" />
                  Mark as New Arrival
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isHot || false}
                  onChange={(e) =>
                  setFormData({ ...formData, isHot: e.target.checked })
                  }
                  className="w-4 h-4 text-orange-600 rounded border-gray-300 focus:ring-orange-500"
                />
                <span className="flex items-center gap-1.5 font-medium text-gray-700">
                  <Flame className="h-4 w-4 text-orange-500" />
                  Mark as Hot Selling
                </span>
              </label>
            </div>

            <div className="md:col-span-2">
              <Input
                label="Image URL"
                value={formData.image}
                onChange={(e) =>
                setFormData({
                  ...formData,
                  image: e.target.value
                })
                }
                placeholder="https://..." />

              <p className="text-xs text-gray-500 mt-1">
                Paste a direct link to an image (Unsplash, etc.)
              </p>
            </div>

            <div className="md:col-span-2">
              <TextArea
                label="Description"
                value={formData.description}
                onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value
                })
                }
                required
                rows={4}
                placeholder="Describe the product features..." />

            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Product'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}