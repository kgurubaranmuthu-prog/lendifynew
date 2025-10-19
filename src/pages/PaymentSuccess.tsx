import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { Button } from '../components/Button';

export const PaymentSuccess: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#34A853]/5 to-[#4285F4]/5 flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-md text-center">
        <div className="w-24 h-24 bg-[#34A853]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={48} className="text-[#34A853]" />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h1>
        <p className="text-gray-600 mb-8">
          Your booking request has been sent to the owner. You'll receive a notification once they respond.
        </p>

        <div className="space-y-3">
          <Button onClick={() => navigate('/inbox')} fullWidth size="lg">
            View Messages
          </Button>
          <Button onClick={() => navigate('/home')} variant="outline" fullWidth>
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};
