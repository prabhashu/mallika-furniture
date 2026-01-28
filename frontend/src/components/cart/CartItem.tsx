import React from 'react';
import { Trash2, Plus, Minus } from 'lucide-react';
import { CartItem as CartItemType } from '../../types';
import { useCart } from '../../context/CartContext';
interface CartItemProps {
  item: CartItemType;
}
export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();
  return (
    <div className="flex gap-4 py-4 border-b border-gray-100 last:border-0">
      <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
        <img
          src={item.image || 'https://via.placeholder.com/150'}
          alt={item.name}
          className="h-full w-full object-cover object-center" />

      </div>

      <div className="flex flex-1 flex-col">
        <div>
          <div className="flex justify-between text-base font-medium text-gray-900">
            <h3 className="line-clamp-2 pr-4">{item.name}</h3>
            <p className="ml-4 whitespace-nowrap">
              LKR {item.price.toLocaleString()}
            </p>
          </div>
          <p className="mt-1 text-sm text-gray-500">{item.category}</p>
        </div>
        <div className="flex flex-1 items-end justify-between text-sm">
          <div className="flex items-center border border-gray-300 rounded-md">
            <button
              type="button"
              className="p-1 hover:bg-gray-100 text-gray-600"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              aria-label="Decrease quantity">

              <Minus className="h-4 w-4" />
            </button>
            <span className="px-2 font-medium text-gray-900 min-w-[1.5rem] text-center">
              {item.quantity}
            </span>
            <button
              type="button"
              className="p-1 hover:bg-gray-100 text-gray-600"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              aria-label="Increase quantity">

              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => removeFromCart(item.id)}
            className="font-medium text-danger hover:text-red-700 flex items-center gap-1">

            <Trash2 className="h-4 w-4" />
            <span className="hidden sm:inline">Remove</span>
          </button>
        </div>
      </div>
    </div>);

}