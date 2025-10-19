import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X } from 'lucide-react';
import { Button } from '../components/Button';
import { Input, TextArea } from '../components/Input';
import { Header, BottomNav } from '../components/Header';
import { useStore } from '../store/useStore';
import { categories } from '../data/mockData';

export const PostItem: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<string[]>([]);

  const [pricePerDay, setPricePerDay] = useState('');
  const [approximateValue, setApproximateValue] = useState('');
  const [securityDeposit, setSecurityDeposit] = useState('');

  const [unavailableDates, setUnavailableDates] = useState<string[]>([]);

  const addItem = useStore(state => state.addItem);
  const currentUser = useStore(state => state.currentUser);

  const handleImageUpload = () => {
    const demoImages = [
      'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=800'
    ];
    setImages([...images, demoImages[images.length % 2]]);
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handlePublish = () => {
    if (!currentUser) return;

    addItem({
      title,
      description,
      category,
      ownerId: currentUser.id,
      pricePerDay: Number(pricePerDay),
      approximateValue: Number(approximateValue),
      securityDeposit: Number(securityDeposit),
      images: images.length > 0 ? images : ['https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800'],
      unavailableDates
    });

    navigate('/my-listings');
  };

  const canProceedStep1 = title && category && description && images.length > 0;
  const canProceedStep2 = pricePerDay && approximateValue && securityDeposit;

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <Header title={`List an Item (${step}/3)`} showBack />

      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="flex gap-2 mb-6">
          {[1, 2, 3].map(s => (
            <div
              key={s}
              className={`flex-1 h-2 rounded-full ${
                s <= step ? 'bg-[#34A853]' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Item Details</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Add Photos *
              </label>
              <div className="grid grid-cols-3 gap-3">
                {images.map((img, index) => (
                  <div key={index} className="relative aspect-square">
                    <img src={img} alt="" className="w-full h-full object-cover rounded-lg" />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
                {images.length < 5 && (
                  <button
                    onClick={handleImageUpload}
                    className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center hover:border-[#34A853] transition-colors"
                  >
                    <Upload size={24} className="text-gray-400" />
                    <span className="text-xs text-gray-500 mt-1">Add Photo</span>
                  </button>
                )}
              </div>
            </div>

            <Input
              label="Item Title *"
              placeholder="e.g., Canon EOS 90D DSLR Camera"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#34A853] focus:border-transparent outline-none"
              >
                <option value="">Select a category</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <TextArea
              label="Item Description *"
              placeholder="Describe your item, what's included, condition, etc."
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={4}
            />

            <Button onClick={handleNext} fullWidth size="lg" disabled={!canProceedStep1}>
              Next: Set Pricing
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Pricing</h2>

            <Input
              label="Rental Price (per day) *"
              type="number"
              placeholder="500"
              value={pricePerDay}
              onChange={e => setPricePerDay(e.target.value)}
              icon={<span className="text-gray-500">₹</span>}
            />

            <Input
              label="Item's Approximate Value *"
              type="number"
              placeholder="15000"
              value={approximateValue}
              onChange={e => setApproximateValue(e.target.value)}
              icon={<span className="text-gray-500">₹</span>}
            />

            <Input
              label="Refundable Security Deposit *"
              type="number"
              placeholder="2000"
              value={securityDeposit}
              onChange={e => setSecurityDeposit(e.target.value)}
              icon={<span className="text-gray-500">₹</span>}
            />

            <div className="flex gap-3">
              <Button onClick={() => setStep(1)} variant="outline" fullWidth>
                Back
              </Button>
              <Button onClick={handleNext} fullWidth size="lg" disabled={!canProceedStep2}>
                Next: Set Availability
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Availability</h2>

            <div className="bg-white rounded-lg shadow-md p-4">
              <p className="text-sm text-gray-600 mb-4">
                By default, your item is available every day. You can block specific dates when the item is not available.
              </p>
              <p className="text-sm text-gray-500">
                Calendar feature would allow selecting dates here
              </p>
            </div>

            <div className="flex gap-3">
              <Button onClick={() => setStep(2)} variant="outline" fullWidth>
                Back
              </Button>
              <Button onClick={handlePublish} fullWidth size="lg">
                Publish Listing
              </Button>
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};
