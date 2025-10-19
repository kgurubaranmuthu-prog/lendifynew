import React from 'react';
import { Star, User } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';

interface ItemCardProps {
  item: {
    id: string;
    title: string;
    pricePerDay: number;
    images: string[];
    rating: number;
    reviewCount: number;
    ownerId: string;
  };
}

export const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  const navigate = useNavigate();
  const users = useStore(state => state.users);
  const owner = users.find(u => u.id === item.ownerId);

  return (
    <div
      onClick={() => navigate(`/item/${item.id}`)}
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-200"
    >
      <div className="relative aspect-[4/3]">
        <img
          src={item.images[0]}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{item.title}</h3>
        <p className="text-lg font-bold text-[#34A853] mb-2">
          ₹{item.pricePerDay}/day
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {owner?.avatar ? (
              <img src={owner.avatar} alt={owner.name} className="w-6 h-6 rounded-full" />
            ) : (
              <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
                <User size={14} />
              </div>
            )}
            <span className="text-sm text-gray-600">{owner?.name}</span>
          </div>
          {item.rating > 0 && (
            <div className="flex items-center gap-1">
              <Star size={14} className="fill-[#FFC107] text-[#FFC107]" />
              <span className="text-sm font-medium">{item.rating}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
