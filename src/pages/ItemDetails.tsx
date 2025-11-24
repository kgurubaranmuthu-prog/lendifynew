import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Shield } from 'lucide-react';
import { Button } from '../components/Button';
import { useStore } from '../store/useStore';

export const ItemDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const items = useStore(state => state.items);
  const users = useStore(state => state.users);
  const communities = useStore(state => state.communities);

  const item = items.find(i => i.id === id);
  if (!item) return <div className="p-6">Item not found</div>;

  const owner = users.find(u => u.id === item.ownerId);
  const ownerCommunity = communities.find(c => c.id === owner?.communityId);

  // Advance amount: use explicit field if provided, otherwise default to 10% of security deposit
  const advanceAmount = item.advance ?? Math.round((item.securityDeposit || 0) * 0.1);

  if (!owner) {
    return <div className="p-6">Owner information not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm sticky top-0 z-10 px-4 py-4">
        <button onClick={() => navigate(-1)} className="text-gray-600 font-medium">
          ← Back
        </button>
      </div>

      {/* Image section */}
      <div className="relative">
        <div className="relative aspect-[4/3] bg-gray-200">
          <img
            src={item.images[currentImageIndex]}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        </div>
        {item.images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {item.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentImageIndex ? 'w-6 bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Title and Price */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h1>
          <p className="text-3xl font-bold text-[#34A853]">₹{item.pricePerDay}/day</p>
          <p className="text-sm text-gray-600 mt-1">Advance: ₹{advanceAmount}</p>
        </div>

        {/* Owner info */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Owner</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={owner.avatar} alt={owner.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <p className="font-semibold text-gray-900">{owner.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  {owner.verifications.aadhaar && (
                    <Shield size={14} className="text-[#34A853]" />
                  )}
                  {owner.rating > 0 && (
                    <div className="flex items-center gap-1">
                      <Star size={14} className="fill-[#FFC107] text-[#FFC107]" />
                      <span className="text-sm font-medium">{owner.rating}</span>
                      <span className="text-xs text-gray-500">({owner.reviewCount})</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <Button size="sm" variant="outline" onClick={() => navigate(`/profile/${owner.id}`)}>
              View Profile
            </Button>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
          <p className="text-gray-600 leading-relaxed">{item.description}</p>
        </div>

        {/* Location */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Location</h3>
          <div className="flex items-center gap-2 text-gray-600">
            <MapPin size={18} />
            <span>{ownerCommunity?.name}</span>
          </div>
        </div>

        {/* Reviews */}
        {item.reviewCount > 0 && (
          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="font-semibold text-gray-900 mb-3">
              Reviews ({item.reviewCount})
            </h3>
            <div className="flex items-center gap-2 mb-4">
              <Star size={24} className="fill-[#FFC107] text-[#FFC107]" />
              <span className="text-2xl font-bold">{item.rating}</span>
              <span className="text-gray-600">out of 5</span>
            </div>
            <p className="text-sm text-gray-500">Sample reviews would appear here</p>
          </div>
        )}
      </div>

      {/* Bottom booking section */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-600">Price per day</p>
            <p className="text-2xl font-bold text-[#34A853]">₹{item.pricePerDay}</p>
            <p className="text-sm text-gray-600">Advance: ₹{advanceAmount}</p>
          </div>
          <Button
            size="lg"
            onClick={() => navigate(`/booking/${item.id}`)}
            className="flex-1 max-w-xs"
          >
            Request to Book
          </Button>
        </div>
      </div>
    </div>
  );
};
