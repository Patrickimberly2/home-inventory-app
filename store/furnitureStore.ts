import { create } from 'zustand';
import type { FurnitureOpenState } from '@/types';

interface FurnitureStoreState {
  openFurniture: Record<string, FurnitureOpenState>;
  toggleFurniture: (furnitureId: string) => void;
  setFurnitureOpen: (furnitureId: string, isOpen: boolean, angle: number) => void;
  closeFurniture: (furnitureId: string) => void;
  closeAllFurniture: () => void;
}

export const useFurnitureStore = create<FurnitureStoreState>((set) => ({
  openFurniture: {},

  toggleFurniture: (furnitureId) =>
    set((state) => {
      const current = state.openFurniture[furnitureId];
      const isOpen = current?.isOpen ?? false;

      return {
        openFurniture: {
          ...state.openFurniture,
          [furnitureId]: {
            furnitureId,
            isOpen: !isOpen,
            openAngle: !isOpen ? 85 : 0,
          },
        },
      };
    }),

  setFurnitureOpen: (furnitureId, isOpen, angle) =>
    set((state) => ({
      openFurniture: {
        ...state.openFurniture,
        [furnitureId]: {
          furnitureId,
          isOpen,
          openAngle: angle,
        },
      },
    })),

  closeFurniture: (furnitureId) =>
    set((state) => ({
      openFurniture: {
        ...state.openFurniture,
        [furnitureId]: {
          furnitureId,
          isOpen: false,
          openAngle: 0,
        },
      },
    })),

  closeAllFurniture: () => set({ openFurniture: {} }),
}));
