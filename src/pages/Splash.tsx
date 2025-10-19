import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const Splash: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/onboarding');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#34A853] to-[#4285F4] flex flex-col items-center justify-center px-4">
      <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-2xl">
        <span className="text-4xl font-bold text-[#34A853]">L</span>
      </div>
      <h1 className="text-4xl font-bold text-white mb-2">Lendify</h1>
      <p className="text-lg text-white/90 text-center max-w-md">
        Share More, Own Less. Your Community's Rental Marketplace.
      </p>
    </div>
  );
};
