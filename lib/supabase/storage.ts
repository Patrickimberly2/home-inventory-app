import { supabase } from './client';

export async function uploadItemPhoto(
  userId: string,
  itemId: string,
  file: File
): Promise<string | null> {
  try {
    const fileExt = file.name.split('.').pop();
    const filePath = `${userId}/${itemId}.${fileExt}`;

    const { error } = await supabase.storage
      .from('item-photos')
      .upload(filePath, file, { upsert: true });

    if (error) {
      console.error('Upload error:', error);
      return null;
    }

    const { data } = supabase.storage
      .from('item-photos')
      .getPublicUrl(filePath);

    return data.publicUrl;
  } catch (err) {
    console.error('Storage error:', err);
    return null;
  }
}

export async function deleteItemPhoto(userId: string, itemId: string) {
  const filePath = `${userId}/${itemId}.jpg`;
  await supabase.storage.from('item-photos').remove([filePath]);
}
