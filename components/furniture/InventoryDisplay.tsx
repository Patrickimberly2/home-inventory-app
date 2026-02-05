'use client';

import { deleteItem } from '@/lib/supabase/database';
import { Trash2 } from 'lucide-react';
import type { Item } from '@/types';

interface InventoryDisplayProps {
  items: Item[];
  onItemRemoved: (itemId: string) => void;
}

export function InventoryDisplay({
  items,
  onItemRemoved,
}: InventoryDisplayProps) {
  const handleRemove = async (itemId: string) => {
    if (window.confirm('Remove this item?')) {
      await deleteItem(itemId);
      onItemRemoved(itemId);
    }
  };

  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-gray-50 p-2 rounded-lg border border-gray-200 hover:border-orange-300 transition group"
        >
          <div className="flex justify-between items-start gap-2">
            <div className="flex-1">
              {item.photo && (
                <img
                  src={item.photo}
                  alt={item.name}
                  className="w-full h-20 object-cover rounded-md mb-1"
                />
              )}
              <p className="font-semibold text-sm text-gray-900">{item.name}</p>
              <div className="flex gap-1 flex-wrap mt-1">
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                  Qty: {item.quantity}
                </span>
                {item.category && (
                  <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                )}
                {item.barcode && (
                  <span className="text-xs bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                    🔍
                  </span>
                )}
              </div>
              {item.description && (
                <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                  {item.description}
                </p>
              )}
            </div>

            <button
              onClick={() => handleRemove(item.id)}
              className="p-1 opacity-0 group-hover:opacity-100 transition text-red-600 hover:bg-red-50 rounded"
              title="Delete item"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
