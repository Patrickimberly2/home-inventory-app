export interface Room {
  id: string;
  user_id: string;
  name: string;
  type: 'kitchen' | 'living_room' | 'bedroom' | 'garage' | 'bathroom';
  icon: string;
  color: string;
  width: number;
  height: number;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface FurnitureState {
  id: string;
  room_id: string;
  user_id: string;
  name: string;
  furniture_type:
    | 'fridge'
    | 'oven'
    | 'counter'
    | 'cabinet'
    | 'pantry'
    | 'sink'
    | 'dishwasher'
    | 'couch'
    | 'shelf'
    | 'coffee_table'
    | 'tv_stand'
    | 'dresser'
    | 'closet'
    | 'bookshelf';
  type: 'cabinet' | 'drawer' | 'shelf' | 'compartment' | 'surface' | 'appliance';
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  is_open: boolean;
  created_at: string;
  updated_at: string;
}

export interface Item {
  id: string;
  furniture_id: string;
  compartment_id: string;
  room_id: string;
  user_id: string;
  name: string;
  description?: string | null;
  quantity: number;
  barcode?: string | null;
  photo?: string | null;
  notes?: string | null;
  category?: string | null;
  x?: number | null;
  y?: number | null;
  width: number;
  height: number;
  created_at: string;
  updated_at: string;
}

export interface InventoryItem extends Item {
  furniture_name: string;
  room_name: string;
  compartment_name?: string;
}

export interface OrganizationSuggestion {
  id: string;
  room_id: string;
  user_id: string;
  suggestion: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
  created_at: string;
}

export interface FurnitureOpenState {
  furnitureId: string;
  isOpen: boolean;
  openAngle: number;
}

export interface DragState {
  isDragging: boolean;
  furnitureId: string | null;
  offset: { x: number; y: number };
}
