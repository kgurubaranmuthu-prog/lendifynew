import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header, BottomNav } from '../components/Header';
import { ItemCard } from '../components/ItemCard';
import { Search } from 'lucide-react';
import { useStore } from '../store/useStore';
import { categories } from '../data/mockData';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const items = useStore(state => state.items);
  const currentUser = useStore(state => state.currentUser);
  const communities = useStore(state => state.communities);

  const userCommunity = communities.find(c => c.id === currentUser?.communityId);

  const trendingItems = items.filter(item => item.rating >= 4.7).slice(0, 3);
  const newListings = items.slice(0, 4);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Welcome back, {currentUser?.name || 'User'}!
            </h2>
            {userCommunity && (
              <p className="text-sm text-gray-600 mt-1">📍 {userCommunity.name}</p>
            )}
          </div>
        </div>

        <div
          onClick={() => navigate('/search')}
          className="flex items-center gap-3 px-4 py-3 bg-white rounded-lg shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-shadow"
        >
          <Search size={20} className="text-gray-400" />
          <span className="text-gray-500">Search for items (e.g., 'DSLR camera')</span>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => navigate(`/browse?category=${category.id}`)}
                className="flex flex-col items-center gap-2 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-[#34A853]/10 rounded-full flex items-center justify-center">
                  <CategoryIcon name={category.icon} />
                </div>
                <span className="text-xs font-medium text-gray-700 text-center">
                  {category.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Trending Near You</h3>
            <button
              onClick={() => navigate('/browse')}
              className="text-sm text-[#4285F4] font-medium hover:underline"
            >
              View All
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {trendingItems.map(item => (
              <div key={item.id} className="min-w-[280px]">
                <ItemCard item={item} />
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">New Listings</h3>
            <button
              onClick={() => navigate('/browse')}
              className="text-sm text-[#4285F4] font-medium hover:underline"
            >
              View All
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {newListings.map(item => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

const CategoryIcon: React.FC<{ name: string }> = ({ name }) => {
  const iconMap: Record<string, string> = {
    Monitor: '💻',
    Home: '🏠',
    PartyPopper: '🎉',
    Luggage: '🧳',
    Dumbbell: '🏋️',
    Wrench: '🔧'
  };

  return <span className="text-2xl">{iconMap[name] || '📦'}</span>;
};
