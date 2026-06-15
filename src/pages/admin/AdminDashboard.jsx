import { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';

const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-white rounded-xl p-6 shadow-sm">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
      </div>
      <div className={`${color} w-14 h-14 rounded-xl flex items-center justify-center text-2xl`}>{icon}</div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await adminAPI.getStats();
        setStats(data);
      } catch (err) {
        console.error('Failed to fetch stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Customers" value={stats?.totalCustomers || 0} icon="👤" color="bg-blue-100" />
        <StatCard title="Professionals" value={stats?.totalProfessionals || 0} icon="💼" color="bg-purple-100" />
        <StatCard title="Total Bookings" value={stats?.totalBookings || 0} icon="📅" color="bg-green-100" />
        <StatCard title="Revenue" value={`₦${(stats?.revenue || 0).toLocaleString()}`} icon="💰" color="bg-pink-100" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="font-semibold text-gray-800 mb-4">Commission</h2>
          <p className="text-2xl font-bold text-pink-500">₦{(stats?.commission || 0).toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-1">Total platform commission earned</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="font-semibold text-gray-800 mb-4">Quick Actions</h2>
          <div className="space-y-2">
            <a href="/admin/users" className="block text-pink-500 hover:underline text-sm">Manage Users →</a>
            <a href="/admin/bookings" className="block text-pink-500 hover:underline text-sm">View Bookings →</a>
            <a href="/admin/payments" className="block text-pink-500 hover:underline text-sm">Transaction History →</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
