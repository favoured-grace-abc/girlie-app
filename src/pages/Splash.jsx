import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/onboarding');
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-pink-400 to-pink-600">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-4">Girlie</h1>
        <p className="text-xl text-pink-100">Your Beauty, Our Passion</p>
      </div>
    </div>
  );
};

export default Splash;
