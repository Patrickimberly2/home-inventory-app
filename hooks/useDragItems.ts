import { useState, useCallback } from 'react';
import { updateItem } from '@/lib/supabase/database';
import type { Item } from '@/types';

interface DragState {
  item: Item | null;
  sourceCompartmentId: string | null;
  offset: { x: number; y: number };
}

export function useDragItems() {
  const [dragState, setDragState] = useState<DragState>({
    item: null,
    sourceCompartmentId: null,
    offset: { x: 0, y: 0 },
  });

  const handleDragStart = useCallback(
    (item: Item, e: React.MouseEvent) => {
      e.preventDefault();
      setDragState({
        item,
        sourceCompartmentId: item.compartment_id,
        offset: {
          x: e.clientX,
          y: e.clientY,
        },
      });
    },
    []
  );

  const handleDragEnd = useCallback(
    async (targetCompartmentId: string, newX?: number, newY?: number) => {
      if (!dragState.item) return;

      const updatedItem: any = {
        compartment_id: targetCompartmentId,
      };

      if (newX !== undefined) updatedItem.x = newX;
      if (newY !== undefined) updatedItem.y = newY;

      try {
        await updateItem(dragState.item.id, updatedItem);
      } catch (err) {
        console.error('Error updating item:', err);
      }

      setDragState({
        item: null,
        sourceCompartmentId: null,
        offset: { x: 0, y: 0 },
      });
    },
    [dragState.item]
  );

  return {
    dragState,
    handleDragStart,
    handleDragEnd,
    isDragging: dragState.item !== null,
  };
}
