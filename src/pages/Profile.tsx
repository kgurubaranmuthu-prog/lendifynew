import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header, BottomNav } from '../components/Header';
import { Settings, Shield, Star } from 'lucide-react';
import { ItemCard } from '../components/ItemCard';
import { useStore } from '../store/useStore';

export const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'listings' | 'rentals' | 'reviews'>('listings');

  const currentUser = useStore(state => state.currentUser);
  const items = useStore(state => state.items);
  const bookings = useStore(state => state.bookings);
  const communities = useStore(state => state.communities);

  if (!currentUser) return null;

  const userCommunity = communities.find(c => c.id === currentUser.communityId);
  const myListings = items.filter(i => i.ownerId === currentUser.id);
  const myRentals = bookings.filter(b => b.renterId === currentUser.id);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <Header />

      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex gap-4">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-20 h-20 rounded-full object-cover"
              />
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{currentUser.name}</h2>
                {userCommunity && (
                  <p className="text-gray-600 mt-1">{userCommunity.name}</p>
                )}
                <div className="flex items-center gap-2 mt-2">
                  {currentUser.verifications.aadhaar && (
                    <div className="flex items-center gap-1 text-xs bg-[#34A853]/10 text-[#34A853] px-2 py-1 rounded-full">
                      <Shield size={12} />
                      <span>Verified</span>
                    </div>
                  )}
                  {currentUser.rating > 0 && (
                    <div className="flex items-center gap-1 text-sm">
                      <Star size={16} className="fill-[#FFC107] text-[#FFC107]" />
                      <span className="font-semibold">{currentUser.rating}</span>
                      <span className="text-gray-500">({currentUser.reviewCount} reviews)</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={() => navigate('/settings')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Settings size={24} className="text-gray-600" />
            </button>
          </div>

          {currentUser.bio && (
            <p className="text-gray-600">{currentUser.bio}</p>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('listings')}
              className={`flex-1 py-3 font-medium transition-colors ${
                activeTab === 'listings'
                  ? 'text-[#34A853] border-b-2 border-[#34A853]'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              My Listings ({myListings.length})
            </button>
            <button
              onClick={() => setActiveTab('rentals')}
              className={`flex-1 py-3 font-medium transition-colors ${
                activeTab === 'rentals'
                  ? 'text-[#34A853] border-b-2 border-[#34A853]'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              My Rentals ({myRentals.length})
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`flex-1 py-3 font-medium transition-colors ${
                activeTab === 'reviews'
                  ? 'text-[#34A853] border-b-2 border-[#34A853]'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Reviews ({currentUser.reviewCount})
            </button>
          </div>

          <div className="p-4">
            {activeTab === 'listings' && (
              <div>
                {myListings.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {myListings.map(item => (
                      <ItemCard key={item.id} item={item} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500 mb-4">You haven't listed any items yet</p>
                    <button
                      onClick={() => navigate('/post-item')}
                      className="text-[#34A853] font-medium hover:underline"
                    >
                      Post your first item
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'rentals' && (
              <div>
                {myRentals.length > 0 ? (
                  <div className="space-y-3">
                    {myRentals.map(booking => {
                      const item = items.find(i => i.id === booking.itemId);
                      return (
                        <div key={booking.id} className="flex gap-3 p-3 border border-gray-200 rounded-lg">
                          <img
                            src={item?.images[0]}
                            alt={item?.title}
                            className="w-20 h-20 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">{item?.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">
                              {booking.startDate} to {booking.endDate}
                            </p>
                            <span className={`inline-block text-xs font-medium px-2 py-1 rounded-full mt-2 ${
                              booking.status === 'completed' ? 'bg-green-100 text-green-800' :
                              booking.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {booking.status}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500">No rental history yet</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="text-center py-12">
                <p className="text-gray-500">Reviews from other users would appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};
