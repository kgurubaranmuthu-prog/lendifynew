import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { Button } from '../components/Button';
import { TextArea } from '../components/Input';
import { useStore } from '../store/useStore';

export const BookingRequest: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [message, setMessage] = useState('');

  const items = useStore(state => state.items);
  const currentUser = useStore(state => state.currentUser);
  const createBooking = useStore(state => state.createBooking);

  const item = items.find(i => i.id === id);

  if (!item) return <div>Item not found</div>;

  const calculateDays = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  };

  const days = calculateDays();
  const rentalFee = days * item.pricePerDay;
  const serviceFee = Math.round(rentalFee * 0.1);
  const totalPayable = rentalFee + serviceFee + item.securityDeposit;

  const handleConfirm = () => {
    if (!currentUser || !startDate || !endDate) return;

    createBooking({
      itemId: item.id,
      renterId: currentUser.id,
      ownerId: item.ownerId,
      startDate,
      endDate,
      totalAmount: rentalFee,
      rentalFee,
      serviceFee,
      securityDeposit: item.securityDeposit
    });

    navigate('/payment-success');
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm px-4 py-4">
        <button onClick={() => navigate(-1)} className="text-gray-600 font-medium">
          ← Back
        </button>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Request to Book</h1>

        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex gap-4">
            <img
              src={item.images[0]}
              alt={item.title}
              className="w-20 h-20 rounded-lg object-cover"
            />
            <div>
              <h3 className="font-semibold text-gray-900">{item.title}</h3>
              <p className="text-lg font-bold text-[#34A853] mt-1">
                ₹{item.pricePerDay}/day
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 space-y-4">
          <h3 className="font-semibold text-gray-900">Select Dates</h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <div className="relative">
                <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="date"
                  value={startDate}
                  onChange={e => setStartDate(e.target.value)}
                  min={minDate}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#34A853] focus:border-transparent outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <div className="relative">
                <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="date"
                  value={endDate}
                  onChange={e => setEndDate(e.target.value)}
                  min={startDate || minDate}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#34A853] focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {days > 0 && (
          <div className="bg-white rounded-lg shadow-md p-4 space-y-3">
            <h3 className="font-semibold text-gray-900">Price Breakdown</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Rental Fee ({days} days)</span>
                <span className="font-medium">₹{rentalFee}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Lendify Service Fee</span>
                <span className="font-medium">₹{serviceFee}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Refundable Security Deposit</span>
                <span className="font-medium">₹{item.securityDeposit}</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-900">Total Payable</span>
                  <span className="font-bold text-[#34A853] text-lg">₹{totalPayable}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <TextArea
          label="Message to Owner (Optional)"
          placeholder="Let the owner know why you need this item..."
          value={message}
          onChange={e => setMessage(e.target.value)}
          rows={3}
        />

        <Button
          onClick={handleConfirm}
          fullWidth
          size="lg"
          disabled={!startDate || !endDate || days <= 0}
        >
          Confirm & Send Request
        </Button>
      </div>
    </div>
  );
};
