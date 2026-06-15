/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useCallback } from 'react';
import { professionalAPI } from '../../services/api';

const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-white rounded-xl p-6 shadow-sm">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <p className="text-3xl font-bold text-gray-800 mt-1">{typeof value === 'number' ? value.toLocaleString() : value}</p>
      </div>
      <div className={`${color} w-14 h-14 rounded-xl flex items-center justify-center text-2xl`}>{icon}</div>
    </div>
  </div>
);

const ProDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    try {
      const data = await professionalAPI.getStats();
      setStats(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchStats(); }, [fetchStats]);

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Professional Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="My Services" value={stats?.totalServices || 0} icon="💇‍♀️" color="bg-pink-100" />
        <StatCard title="Pending Requests" value={stats?.pendingBookings || 0} icon="⏳" color="bg-yellow-100" />
        <StatCard title="Confirmed" value={stats?.confirmedBookings || 0} icon="✅" color="bg-blue-100" />
        <StatCard title="Completed" value={stats?.completedBookings || 0} icon="🎉" color="bg-green-100" />
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="font-semibold text-gray-800 mb-2">Total Earnings</h2>
        <p className="text-4xl font-bold text-pink-500">₦{(stats?.totalEarnings || 0).toLocaleString()}</p>
        <p className="text-sm text-gray-400 mt-1">All-time earnings from completed bookings</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a href="/professional/bookings" className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="font-semibold text-gray-800 mb-2">📋 Booking Requests</h3>
          <p className="text-sm text-gray-500">
            {stats?.pendingBookings > 0
              ? `You have ${stats.pendingBookings} pending request${stats.pendingBookings > 1 ? 's' : ''}`
              : 'No pending requests'}
          </p>
        </a>
        <a href="/professional/earnings" className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="font-semibold text-gray-800 mb-2">💰 View Earnings</h3>
          <p className="text-sm text-gray-500">Track your daily, weekly, and monthly income</p>
        </a>
      </div>
    </div>
  );
};

export default ProDashboard;
