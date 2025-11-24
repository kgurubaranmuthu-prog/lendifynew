import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Header, BottomNav } from '../components/Header';
import { ItemCard } from '../components/ItemCard';
import { Filter } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Button } from '../components/Button';

export const Browse: React.FC = () => {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');

  const items = useStore(state => state.items);
  const communities = useStore(state => state.communities);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
  const [communityFilter, setCommunityFilter] = useState('all');

  const filteredItems = items.filter(item => {
    if (categoryFilter && item.category !== categoryFilter) return false;
    if (communityFilter !== 'all') {

// match by communityId (either item.communityId or owner.communityId)

const owner = useStore.getState().users.find(u => u.id === item.ownerId);

if (owner?.communityId !== communityFilter) return false;

}
    if (item.pricePerDay < priceRange.min || item.pricePerDay > priceRange.max) return false;
    return true;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === 'price-low') return a.pricePerDay - b.pricePerDay;
    if (sortBy === 'price-high') return b.pricePerDay - a.pricePerDay;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <Header title="Browse Items" />

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="flex gap-3 mb-6">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2"
          >
            <Filter size={18} />
            Filter
          </Button>
          {/* Community filter dropdown */}

<select

value={communityFilter}

onChange={e => setCommunityFilter(e.target.value)}

className="px-3 py-2 border-2 border-[#4285F4] text-[#4285F4] rounded-lg text-sm font-medium"

>

<option value="all">All Communities</option>

{communities.map(c => (

<option key={c.id} value={c.id}>{c.name}</option>

))}

</select>

{/* Sort options */}
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="px-3 py-2 border-2 border-[#34A853] text-[#34A853] rounded-lg text-sm font-medium"
          >
            <option value="relevance">Sort by Relevance</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Rating</option>
          </select>
        </div>

        {showFilters && (
          <div className="bg-white rounded-lg shadow-md p-4 mb-6">
            <h3 className="font-semibold mb-3">Price Range</h3>
            <div className="flex items-center gap-4">
              <input
                type="number"
                value={priceRange.min}
                onChange={e => setPriceRange({ ...priceRange, min: Number(e.target.value) })}
                placeholder="Min"
                className="w-24 px-3 py-2 border border-gray-300 rounded-lg"
              />
              <span>to</span>
              <input
                type="number"
                value={priceRange.max}
                onChange={e => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                placeholder="Max"
                className="w-24 px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        )}

        <p className="text-sm text-gray-600 mb-4">
          {sortedItems.length} items found
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {sortedItems.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>

        {sortedItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No items found matching your criteria</p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};
