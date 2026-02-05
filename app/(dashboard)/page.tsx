'use client';

import { useEffect, useState } from 'react';
import { getCurrentUser } from '@/lib/supabase/client';
import { getRooms, createRoom } from '@/lib/supabase/database';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import type { Room } from '@/types';

export default function DashboardPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const loadData = async () => {
      try {
        const currentUser = await getCurrentUser();
        if (!currentUser) {
          router.push('/');
          return;
        }
        setUser(currentUser);

        const { data } = await getRooms(currentUser.id);
        if (data) setRooms(data);
      } catch (err) {
        console.error('Error loading:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [router]);

  const handleAddRoom = async () => {
    if (!user) return;

    const name = prompt('Room name (e.g., Kitchen):');
    if (!name) return;

    try {
      const { data } = await createRoom({
        user_id: user.id,
        name,
        type: 'kitchen',
        icon: '🏠',
        color: '#3B82F6',
        width: 1200,
        height: 600,
      });

      if (data) setRooms([...rooms, data]);
    } catch (err) {
      alert('Error creating room');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <h1 className="text-3xl font-bold">My Home</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        <button
          onClick={handleAddRoom}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold flex items-center gap-2 mb-8"
        >
          <Plus size={20} /> Add Room
        </button>

        {rooms.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center">
            <p className="text-gray-600 mb-4">No rooms yet</p>
            <button
              onClick={handleAddRoom}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              Create room
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <Link
                key={room.id}
                href={`/dashboard/room/${room.id}`}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition"
              >
                <div className="text-4xl mb-2">{room.icon}</div>
                <h3 className="font-bold text-lg">{room.name}</h3>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
