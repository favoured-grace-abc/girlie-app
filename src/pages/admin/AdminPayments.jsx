/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useCallback } from 'react';
import { adminAPI } from '../../services/api';
import { formatDate } from '../../utils/helpers';

const AdminPayments = () => {
  const [payments, setPayments] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchPayments = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminAPI.getPayments({ page, limit: 20 });
      setPayments(data.payments);
      setTotal(data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  const totalPages = Math.ceil(total / 20);

  const totalRevenue = payments.reduce((sum, p) => sum + (p.status === 'success' ? p.amount : 0), 0);
  const totalCommission = payments.reduce((sum, p) => sum + (p.commission || 0), 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Payment Monitoring</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-gray-500 text-sm">Total Transactions</p>
          <p className="text-2xl font-bold text-gray-800">{total}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-gray-500 text-sm">Revenue (Page)</p>
          <p className="text-2xl font-bold text-green-600">₦{totalRevenue.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-gray-500 text-sm">Commission (Page)</p>
          <p className="text-2xl font-bold text-pink-500">₦{totalCommission.toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Reference</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Customer</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Provider</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Amount</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Commission</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Method</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Status</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr><td colSpan={8} className="px-6 py-12 text-center text-gray-500">Loading...</td></tr>
            ) : payments.length === 0 ? (
              <tr><td colSpan={8} className="px-6 py-12 text-center text-gray-500">No payments found</td></tr>
            ) : payments.map((p) => (
              <tr key={p._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-600 font-mono">{p.reference || '—'}</td>
                <td className="px-6 py-4 text-sm text-gray-800">{p.customerId?.name || 'N/A'}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{p.providerId?.name || 'N/A'}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-800">₦{p.amount.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-gray-600">₦{(p.commission || 0).toLocaleString()}</td>
                <td className="px-6 py-4 text-sm capitalize">{p.paymentMethod}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    p.status === 'success' ? 'bg-green-100 text-green-700' :
                    p.status === 'failed' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{formatDate(p.createdAt)}</td>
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
    </div>
  );
};

export default AdminPayments;
