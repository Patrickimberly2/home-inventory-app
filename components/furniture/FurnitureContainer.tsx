'use client';

import { useRef, useState } from 'react';
import { updateContainer } from '@/lib/supabase/database';
import type { FurnitureState } from '@/types';

interface FurnitureContainerProps {
  furniture: FurnitureState;
  children: React.ReactNode;
  onDragStart?: () => void;
  onDragEnd?: (x: number, y: number) => void;
}

export function FurnitureContainer({
  furniture,
  children,
  onDragStart,
  onDragEnd,
}: FurnitureContainerProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [position, setPosition] = useState({ x: furniture.x, y: furniture.y });

  const containerRef = useRef<SVGGElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('[data-no-drag]')) {
      return;
    }

    e.preventDefault();
    setIsDragging(true);
    onDragStart?.();

    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;

    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;

    setPosition({ x: newX, y: newY });
  };

  const handleMouseUp = async (e: MouseEvent) => {
    if (!isDragging) return;

    setIsDragging(false);
    onDragEnd?.(position.x, position.y);

    await updateContainer(furniture.id, {
      x: position.x,
      y: position.y,
    });
  };

  return (
    <g
      ref={containerRef}
      transform={`translate(${position.x}, ${position.y})`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove as any}
      onMouseUp={handleMouseUp as any}
      style={{
        cursor: isDragging ? 'grabbing' : 'grab',
        userSelect: 'none',
      }}
    >
      {children}
    </g>
  );
}
