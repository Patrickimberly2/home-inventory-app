'use client';

import { useState } from 'react';
import { createItem, uploadItemPhoto } from '@/lib/supabase/database';
import { Camera, X } from 'lucide-react';
import type { Item } from '@/types';

interface QuickAddFormProps {
  furnitureId: string;
  compartmentId: string;
  roomId?: string;
  userId?: string;
  onItemAdded: (item: Item) => void;
  onCancel: () => void;
}

export function QuickAddForm({
  furnitureId,
  compartmentId,
  roomId = '',
  userId = 'temp-user',
  onItemAdded,
  onCancel,
}: QuickAddFormProps) {
  const [step, setStep] = useState<'method' | 'photo' | 'form'>('method');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    quantity: 1,
    barcode: '',
    category: '',
    notes: '',
    photo: null as File | null,
    photoPreview: '',
  });
  const [loading, setLoading] = useState(false);

  const handlePhotoCapture = (photoUrl: string) => {
    setFormData({ ...formData, photoPreview: photoUrl });
    setStep('form');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert('Item name required');
      return;
    }

    setLoading(true);

    try {
      let photoUrl = '';
      if (formData.photo) {
        const tempId = `item_${Date.now()}`;
        const uploaded = await uploadItemPhoto(userId, tempId, formData.photo);
        photoUrl = uploaded || '';
      }

      const newItem: Item = {
        id: `item_${Date.now()}`,
        furniture_id: furnitureId,
        compartment_id: compartmentId,
        room_id: roomId,
        user_id: userId,
        name: formData.name,
        description: formData.description || null,
        quantity: formData.quantity,
        barcode: formData.barcode || null,
        photo: photoUrl || null,
        notes: formData.notes || null,
        category: formData.category || null,
        width: 40,
        height: 40,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      await createItem(newItem);
      onItemAdded(newItem);
    } catch (err) {
      console.error('Error adding item:', err);
      alert('Failed to add item');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, photo: file });

      const reader = new FileReader();
      reader.onloadend = () => {
        const url = reader.result as string;
        setFormData((prev) => ({
          ...prev,
          photoPreview: url,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
      {step === 'method' && (
        <div className="space-y-2">
          <button
            onClick={() => setStep('photo')}
            className="w-full p-2 bg-white border border-blue-300 rounded-lg hover:bg-blue-50 text-sm font-semibold flex items-center gap-2"
          >
            <Camera size={16} /> Take Photo
          </button>
          <button
            onClick={() => setStep('form')}
            className="w-full p-2 bg-white border border-blue-300 rounded-lg hover:bg-blue-50 text-sm font-semibold"
          >
            ✏️ Manual Entry
          </button>
        </div>
      )}

      {step === 'photo' && (
        <div className="space-y-2">
          <label className="flex items-center justify-center w-full h-24 border-2 border-dashed border-blue-400 rounded-lg cursor-pointer hover:bg-blue-100 transition">
            <div className="text-center">
              <Camera size={20} className="mx-auto text-blue-600" />
              <p className="text-xs text-gray-700">Click to upload</p>
            </div>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {formData.photoPreview && (
            <img
              src={formData.photoPreview}
              alt="Preview"
              className="w-full h-20 object-cover rounded-lg"
            />
          )}

          <button
            type="button"
            onClick={() => setStep('form')}
            className="w-full bg-gray-200 text-gray-900 py-1 rounded text-sm hover:bg-gray-300"
          >
            Next
          </button>
        </div>
      )}

      {step === 'form' && (
        <form onSubmit={handleSubmit} className="space-y-2">
          <input
            type="text"
            placeholder="Item name *"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            className="w-full px-2 py-1 text-sm border rounded outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="number"
            placeholder="Qty"
            value={formData.quantity}
            onChange={(e) =>
              setFormData({
                ...formData,
                quantity: Math.max(1, parseInt(e.target.value) || 1),
              })
            }
            className="w-full px-2 py-1 text-sm border rounded outline-none focus:ring-2 focus:ring-blue-500"
            min="1"
          />

          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            className="w-full px-2 py-1 text-sm border rounded outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Category</option>
            <option value="Food">Food</option>
            <option value="Drink">Drink</option>
            <option value="Leftovers">Leftovers</option>
            <option value="Other">Other</option>
          </select>

          <textarea
            placeholder="Notes"
            value={formData.notes}
            onChange={(e) =>
              setFormData({ ...formData, notes: e.target.value })
            }
            className="w-full px-2 py-1 text-sm border rounded outline-none focus:ring-2 focus:ring-blue-500"
            rows={2}
          />

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={!formData.name.trim() || loading}
              className="flex-1 bg-blue-600 text-white py-1 rounded text-sm font-semibold hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading ? 'Adding...' : 'Add'}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-300 text-gray-900 py-1 rounded text-sm font-semibold hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
