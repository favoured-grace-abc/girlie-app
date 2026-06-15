/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useCallback } from 'react';
import { professionalAPI } from '../../services/api';
import { formatDate } from '../../utils/helpers';

const ProReviews = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchReviews = useCallback(async () => {
    try {
      const result = await professionalAPI.getReviews();
      setData(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchReviews(); }, [fetchReviews]);

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Reviews</h1>
        <div className="text-right">
          <div className="text-3xl font-bold text-pink-500">{data?.average || '0.0'}</div>
          <p className="text-sm text-gray-500">{data?.total || 0} review{data?.total !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      ) : !data?.reviews?.length ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">⭐</div>
          <p className="text-gray-500">No reviews yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {data.reviews.map((r) => (
            <div key={r._id} className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-lg">
                  {r.customerId?.profileImage ? (
                    <img src={r.customerId.profileImage} alt="" loading="lazy" className="w-full h-full rounded-full object-cover" />
                  ) : '👤'}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{r.customerId?.name || 'Anonymous'}</p>
                  <p className="text-xs text-gray-400">{formatDate(r.createdAt)}</p>
                </div>
                <div className="ml-auto flex items-center gap-1">
                  <span className="text-yellow-500">⭐</span>
                  <span className="font-medium text-gray-700">{r.rating}</span>
                </div>
              </div>
              {r.comment && <p className="text-gray-600 text-sm">{r.comment}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProReviews;
