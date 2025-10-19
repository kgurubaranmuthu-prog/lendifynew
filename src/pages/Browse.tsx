import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Header, BottomNav } from '../components/Header';
import { ItemCard } from '../components/ItemCard';
import { Filter, ArrowUpDown } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Button } from '../components/Button';

export const Browse: React.FC = () => {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');

  const items = useStore(state => state.items);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });

  const filteredItems = items.filter(item => {
    if (categoryFilter && item.category !== categoryFilter) return false;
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

      <div className="max-w-7xl mx-auto px-4 py-4">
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
