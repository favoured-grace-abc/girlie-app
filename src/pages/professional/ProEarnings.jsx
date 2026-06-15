/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useCallback } from 'react';
import { professionalAPI } from '../../services/api';
import { formatDate } from '../../utils/helpers';

const ProEarnings = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchEarnings = useCallback(async () => {
    try {
      const result = await professionalAPI.getEarnings();
      setData(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchEarnings(); }, [fetchEarnings]);

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Earnings</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-yellow-400">
          <p className="text-gray-500 text-sm">Today</p>
          <p className="text-3xl font-bold text-gray-800 mt-1">₦{(data?.daily || 0).toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-blue-400">
          <p className="text-gray-500 text-sm">This Week</p>
          <p className="text-3xl font-bold text-gray-800 mt-1">₦{(data?.weekly || 0).toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-pink-400">
          <p className="text-gray-500 text-sm">This Month</p>
          <p className="text-3xl font-bold text-gray-800 mt-1">₦{(data?.monthly || 0).toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">Recent Transactions</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {data?.transactions?.length === 0 ? (
            <div className="p-6 text-center text-gray-400 text-sm">No transactions yet</div>
          ) : data?.transactions?.map((t) => (
            <div key={t._id} className="px-6 py-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-800">{t.bookingId?.serviceId?.name || 'Service'}</p>
                <p className="text-xs text-gray-400">{formatDate(t.createdAt)} · {t.paymentMethod}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-green-600">+₦{t.amount.toLocaleString()}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  t.status === 'success' ? 'bg-green-100 text-green-700' :
                  t.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>{t.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProEarnings;
