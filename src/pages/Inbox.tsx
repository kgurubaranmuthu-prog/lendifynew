import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header, BottomNav } from '../components/Header';
import { MessageSquare } from 'lucide-react';
import { useStore } from '../store/useStore';

export const Inbox: React.FC = () => {
  const navigate = useNavigate();
  const bookings = useStore(state => state.bookings);
  const items = useStore(state => state.items);
  const users = useStore(state => state.users);
  const currentUser = useStore(state => state.currentUser);

  const myConversations = bookings.filter(
    b => b.renterId === currentUser?.id || b.ownerId === currentUser?.id
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <Header title="Messages" />

      <div className="max-w-4xl mx-auto px-4 py-6">
        {myConversations.length > 0 ? (
          <div className="space-y-2">
            {myConversations.map(booking => {
              const item = items.find(i => i.id === booking.itemId);
              const otherUserId = booking.renterId === currentUser?.id ? booking.ownerId : booking.renterId;
              const otherUser = users.find(u => u.id === otherUserId);

              return (
                <button
                  key={booking.id}
                  onClick={() => navigate(`/chat/${booking.id}`)}
                  className="w-full bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow text-left"
                >
                  <div className="flex gap-3">
                    <img
                      src={otherUser?.avatar}
                      alt={otherUser?.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-gray-900">{otherUser?.name}</h3>
                        <span className="text-xs text-gray-500">2h ago</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{item?.title}</p>
                      <p className="text-sm text-gray-500 line-clamp-1">
                        Last message preview would appear here...
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <MessageSquare size={64} className="text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No messages yet</h3>
            <p className="text-gray-600 text-center max-w-md">
              When you book an item or receive a booking request, you'll be able to chat here
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};
