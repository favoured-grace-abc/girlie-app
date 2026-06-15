/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useCallback } from 'react';
import { adminAPI } from '../../services/api';
import { getStatusColor, formatDate } from '../../utils/helpers';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [disputeModal, setDisputeModal] = useState(null);
  const [disputeNotes, setDisputeNotes] = useState('');

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 20 };
      if (status) params.status = status;
      const data = await adminAPI.getBookings(params);
      setBookings(data.bookings);
      setTotal(data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, status]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleResolve = async (id) => {
    try {
      await adminAPI.resolveDispute(id, { status: 'resolved', notes: disputeNotes });
      setDisputeModal(null);
      setDisputeNotes('');
    } catch (err) {
      console.error(err);
    }
  };

  const totalPages = Math.ceil(total / 20);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Booking Management</h1>

      <div className="flex gap-4 items-center">
        <select
          value={status}
          onChange={(e) => { setStatus(e.target.value); setPage(1); }}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
          <option value="disputed">Disputed</option>
        </select>
        <span className="text-sm text-gray-500">{total} bookings found</span>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Customer</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Professional</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Service</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Date</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Status</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">Loading...</td></tr>
            ) : bookings.length === 0 ? (
              <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">No bookings found</td></tr>
            ) : bookings.map((b) => (
              <tr key={b._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-800">{b.customerId?.name || 'N/A'}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{b.providerId?.name || 'N/A'}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{b.serviceId?.name || 'N/A'}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{formatDate(b.date)}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(b.status)}`}>
                    {b.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => setDisputeModal(b)}
                    className="text-orange-500 hover:text-orange-700 text-sm font-medium"
                  >
                    Resolve
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}
            className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50">Previous</button>
          <span className="px-4 py-2 text-sm text-gray-600">Page {page} of {totalPages}</span>
          <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}
            className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50">Next</button>
        </div>
      )}

      {disputeModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Resolve Dispute</h2>
            <p className="text-sm text-gray-500 mb-4">Booking: {disputeModal.serviceId?.name} with {disputeModal.providerId?.name}</p>
            <textarea
              placeholder="Resolution notes..."
              value={disputeNotes}
              onChange={(e) => setDisputeNotes(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 h-24 resize-none mb-4"
            />
            <div className="flex gap-3">
              <button onClick={() => handleResolve(disputeModal._id)}
                className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600">Mark Resolved</button>
              <button onClick={() => setDisputeModal(null)}
                className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-50">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBookings;
