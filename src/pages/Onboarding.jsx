import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const slides = [
  {
    title: 'Find Nearby Beauty Experts',
    description: 'Discover top-rated beauty professionals near you',
    icon: '📍',
  },
  {
    title: 'Book Appointments Easily',
    description: 'Schedule your beauty services in just a few taps',
    icon: '📅',
  },
  {
    title: 'Request Home Services',
    description: 'Get pampered at the comfort of your home',
    icon: '🏠',
  },
];

const Onboarding = () => {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    } else {
      navigate('/login');
    }
  };

  const slide = slides[current];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white px-6">
      <div className="text-8xl mb-8">{slide.icon}</div>
      <h2 className="text-3xl font-bold text-gray-800 text-center mb-4">{slide.title}</h2>
      <p className="text-lg text-gray-500 text-center mb-12">{slide.description}</p>
      <div className="flex gap-2 mb-12">
        {slides.map((_, i) => (
          <div key={i} className={`w-3 h-3 rounded-full ${i === current ? 'bg-pink-500' : 'bg-gray-300'}`} />
        ))}
      </div>
      <button
        onClick={handleNext}
        className="w-full bg-pink-500 text-white py-4 rounded-xl text-lg font-semibold hover:bg-pink-600 max-w-sm"
      >
        {current < slides.length - 1 ? 'Next' : 'Get Started'}
      </button>
    </div>
  );
};

export default Onboarding;
