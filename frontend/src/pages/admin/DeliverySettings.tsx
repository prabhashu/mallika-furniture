import React, { useState } from 'react';
import { Save, Truck } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAdmin } from '../../context/AdminContext';
export function DeliverySettings() {
  const { deliveryRate, updateDeliveryRate } = useAdmin();
  const [rate, setRate] = useState(deliveryRate);
  const [isSaved, setIsSaved] = useState(false);
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateDeliveryRate(rate);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };
  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Delivery Settings
        </h1>
        <p className="text-gray-500">Configure delivery charges and zones.</p>
      </div>

      <div className="max-w-xl">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-blue-50 text-primary rounded-lg">
              <Truck className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Delivery Rate Configuration
              </h2>
              <p className="text-sm text-gray-500">
                Set the base rate for delivery calculations.
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <Input
                label="Price Per Kilometer (LKR)"
                type="number"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                min="0"
                required />

              <p className="text-xs text-gray-500 mt-2">
                This rate will be used to calculate delivery fees based on
                customer distance from Pannala.
              </p>
            </div>

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              {isSaved ?
              <span className="text-green-600 text-sm font-medium flex items-center gap-2">
                  ✅ Settings saved successfully!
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