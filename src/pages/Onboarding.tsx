import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';

const onboardingSlides = [
  {
    title: 'Welcome to Lendify!',
    description: 'Rent anything you need from trusted neighbors in your community.',
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: 'A Secure Way to Share',
    description: 'Every member is verified with our 3-step process for your peace of mind.',
    image: 'https://images.pexels.com/photos/6893884/pexels-photo-6893884.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: 'Earn from Your Assets',
    description: 'Turn your idle belongings into a source of income, safely and easily.',
    image: 'https://images.pexels.com/photos/3943716/pexels-photo-3943716.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export const Onboarding: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentSlide < onboardingSlides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate('/login');
    }
  };

  const handleSkip = () => {
    navigate('/login');
  };

  const slide = onboardingSlides[currentSlide];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#34A853]/10 to-[#4285F4]/10 flex flex-col">
      <div className="flex justify-end p-4">
        <button onClick={handleSkip} className="text-[#4285F4] font-medium">
          Skip
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <div className="mb-8">
          <img
            src={slide.image}
            alt={slide.title}
            className="w-64 h-64 object-cover rounded-2xl shadow-xl"
          />
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
          {slide.title}
        </h2>
        <p className="text-lg text-gray-600 text-center max-w-md mb-8">
          {slide.description}
        </p>

        <div className="flex gap-2 mb-8">
          {onboardingSlides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide ? 'w-8 bg-[#34A853]' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>

        <Button onClick={handleNext} size="lg" fullWidth className="max-w-md">
          Continue
        </Button>
      </div>
    </div>
  );
};
