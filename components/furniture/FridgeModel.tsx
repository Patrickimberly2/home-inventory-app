'use client';

import { useState } from 'react';
import { useFurnitureStore } from '@/store/furnitureStore';
import { InventoryDisplay } from './InventoryDisplay';
import { QuickAddForm } from '@/components/items/QuickAddForm';
import type { FurnitureState, Item } from '@/types';

interface FridgeModelProps {
  furniture: FurnitureState;
  items: Item[];
  onItemAdded: (item: Item) => void;
  onItemRemoved: (itemId: string) => void;
}

export function FridgeModel({
  furniture,
  items,
  onItemAdded,
  onItemRemoved,
}: FridgeModelProps) {
  const { openFurniture, toggleFurniture } = useFurnitureStore();
  const [showAddForm, setShowAddForm] = useState(false);

  const state = openFurniture[furniture.id] || {
    isOpen: false,
    openAngle: 0,
  };

  const width = furniture.width;
  const height = furniture.height;
  const doorAngle = state.isOpen ? 85 : 0;

  const freezerItems = items.filter((i) => i.compartment_id === 'freezer');
  const fridgeItems = items.filter((i) => i.compartment_id === 'fridge');

  return (
    <g>
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        fill="#E8E8E8"
        stroke="#333"
        strokeWidth={3}
        rx={8}
      />

      <rect
        x={4}
        y={4}
        width={width - 8}
        height={height - 8}
        fill="none"
        stroke="#999"
        strokeWidth={1}
      />

      <g
        style={{
          transformOrigin: `${width / 4}px ${height / 4}px`,
          transform: `rotateZ(${doorAngle * 0.4}deg)`,
          transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <rect
          x={2}
          y={2}
          width={width / 2 - 4}
          height={height / 2 - 4}
          fill="#B0B0B0"
          stroke="#555"
          strokeWidth={2}
          rx={4}
        />

        <rect
          x={8}
          y={8}
          width={width / 2 - 16}
          height={height / 2 - 20}
          fill="#87CEEB"
          stroke="#333"
          strokeWidth={1}
        />

        <circle cx={width / 2 - 8} cy={height / 4} r={4} fill="#FFD700" />

        <text
          x={width / 4 - 2}
          y={height * 0.35}
          fontSize="11"
          fontWeight="bold"
          fill="#333"
          textAnchor="middle"
        >
          Freezer
        </text>
      </g>

      <g
        style={{
          transformOrigin: `${(width * 3) / 4}px ${height / 4}px`,
          transform: `rotateZ(${-doorAngle * 0.4}deg)`,
          transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <rect
          x={width / 2 + 2}
          y={2}
          width={width / 2 - 4}
          height={height / 2 - 4}
          fill="#B0B0B0"
          stroke="#555"
          strokeWidth={2}
          rx={4}
        />

        <rect
          x={width / 2 + 8}
          y={8}
          width={width / 2 - 16}
          height={height / 2 - 20}
          fill="#E0F8FF"
          stroke="#333"
          strokeWidth={1}
        />

        <circle cx={width / 2 + 8} cy={height / 4} r={4} fill="#FFD700" />

        <text
          x={(width * 3) / 4 + 2}
          y={height * 0.35}
          fontSize="11"
          fontWeight="bold"
          fill="#333"
          textAnchor="middle"
        >
          Fridge
        </text>
      </g>

      <rect
        x={2}
        y={height / 2 + 2}
        width={width - 4}
        height={height / 2 - 6}
        fill="#A0A0A0"
        stroke="#555"
        strokeWidth={2}
        rx={4}
      />

      <rect
        x={8}
        y={height / 2 + 8}
        width={width - 16}
        height={height / 2 - 20}
        fill="#F0F0F0"
        stroke="#333"
        strokeWidth={1}
      />

      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        fill="transparent"
        stroke="none"
        style={{ cursor: 'pointer' }}
        onClick={() => toggleFurniture(furniture.id)}
      />

      {state.isOpen && (
        <g data-no-drag="true">
          <foreignObject
            x={width + 20}
            y={0}
            width={380}
            height={height + 100}
            style={{ overflow: 'visible' }}
          >
            <div className="bg-white border-2 border-orange-400 rounded-lg p-4 shadow-2xl">
              <div className="mb-4 border-b pb-3">
                <h3 className="font-bold text-lg">Fridge Contents</h3>
                <p className="text-xs text-gray-600">
                  Freezer: {freezerItems.length} | Fridge: {fridgeItems.length}
                </p>
              </div>

              {freezerItems.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-semibold text-sm mb-2">❄️ Freezer</h4>
                  <InventoryDisplay
                    items={freezerItems}
                    onItemRemoved={onItemRemoved}
                  />
                </div>
              )}

              {fridgeItems.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-semibold text-sm mb-2">🧊 Fridge</h4>
                  <InventoryDisplay
                    items={fridgeItems}
                    onItemRemoved={onItemRemoved}
                  />
                </div>
              )}

              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold text-sm mb-3"
              >
                + Add Item
              </button>

              {showAddForm && (
                <QuickAddForm
                  furnitureId={furniture.id}
                  compartmentId="fridge"
                  onItemAdded={(item) => {
                    onItemAdded(item);
                    setShowAddForm(false);
                  }}
                  onCancel={() => setShowAddForm(false)}
                />
              )}

              <button
                onClick={() => toggleFurniture(furniture.id)}
                className="w-full bg-gray-300 text-gray-900 py-2 rounded-lg hover:bg-gray-400 font-semibold text-sm"
              >
                Close Fridge
              </button>
            </div>
          </foreignObject>
        </g>
      )}

      <text
        x={width / 2}
        y={height + 25}
        textAnchor="middle"
        fontSize="14"
        fontWeight="bold"
        fill="#333"
        pointerEvents="none"
      >
        🧊 {furniture.name}
      </text>

      {items.length > 0 && (
        <g>
          <circle
            cx={width - 12}
            cy={12}
            r={12}
            fill="#FF6B6B"
            stroke="#333"
            strokeWidth={1}
          />
          <text
            x={width - 12}
            y={16}
            textAnchor="middle"
            fontSize="12"
            fontWeight="bold"
            fill="white"
          >
            {items.length}
          </text>
        </g>
      )}
    </g>
  );
}
