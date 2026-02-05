import { supabase } from './client';

// ROOMS
export async function getRooms(userId: string) {
  return supabase
    .from('rooms')
    .select('*')
    .eq('user_id', userId)
    .order('created_at');
}

export async function getRoom(roomId: string) {
  return supabase
    .from('rooms')
    .select('*')
    .eq('id', roomId)
    .single();
}

export async function createRoom(room: any) {
  return supabase.from('rooms').insert(room).select().single();
}

export async function updateRoom(roomId: string, updates: any) {
  return supabase
    .from('rooms')
    .update(updates)
    .eq('id', roomId)
    .select()
    .single();
}

// FURNITURE
export async function getContainers(roomId: string) {
  return supabase
    .from('furniture')
    .select('*')
    .eq('room_id', roomId)
    .order('created_at');
}

export async function createContainer(container: any) {
  return supabase.from('furniture').insert(container).select().single();
}

export async function updateContainer(containerId: string, updates: any) {
  return supabase
    .from('furniture')
    .update(updates)
    .eq('id', containerId)
    .select()
    .single();
}

// ITEMS
export async function getItems(furnitureId: string) {
  return supabase
    .from('items')
    .select('*')
    .eq('furniture_id', furnitureId)
    .order('created_at');
}

export async function getRoomItems(roomId: string) {
  return supabase
    .from('items')
    .select('*')
    .eq('room_id', roomId)
    .order('created_at');
}

export async function createItem(item: any) {
  return supabase.from('items').insert(item).select().single();
}

export async function updateItem(itemId: string, updates: any) {
  return supabase
    .from('items')
    .update(updates)
    .eq('id', itemId)
    .select()
    .single();
}

export async function deleteItem(itemId: string) {
  return supabase.from('items').delete().eq('id', itemId);
}

export async function getAllInventory(userId: string) {
  return supabase
    .from('items')
    .select(
      `
      *,
      furniture:furniture_id(name, furniture_type),
      room:room_id(name)
    `
    )
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
}
