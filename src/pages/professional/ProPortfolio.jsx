/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useCallback } from 'react';
import { professionalAPI } from '../../services/api';
import { userAPI } from '../../services/api';

const ProPortfolio = () => {
  const [portfolio, setPortfolio] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imageUrl, setImageUrl] = useState('');

  const fetchProfile = useCallback(async () => {
    try {
      const data = await userAPI.getProfile();
      setPortfolio(data.portfolio || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchProfile(); }, [fetchProfile]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!imageUrl.trim()) return;
    try {
      await professionalAPI.addPortfolioImage(imageUrl.trim());
      setImageUrl('');
      fetchProfile();
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemove = async (url) => {
    try {
      await professionalAPI.removePortfolioImage(url);
      fetchProfile();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Portfolio</h1>

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          type="text"
          placeholder="Enter image URL..."
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
        <button type="submit" className="bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 font-medium">Add</button>
      </form>

      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      ) : portfolio.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🖼️</div>
          <p className="text-gray-500">No portfolio images yet</p>
          <p className="text-gray-400 text-sm mt-2">Add images to showcase your work</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {portfolio.map((url, i) => (
            <div key={i} className="relative group">
              <div className="bg-pink-100 rounded-xl h-40 flex items-center justify-center overflow-hidden">
                {url.startsWith('http') ? (
                  <img src={url} alt={`Portfolio ${i + 1}`} loading="lazy" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-4xl">💇‍♀️</span>
                )}
              </div>
              <button
                onClick={() => handleRemove(url)}
                className="absolute top-2 right-2 bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProPortfolio;
