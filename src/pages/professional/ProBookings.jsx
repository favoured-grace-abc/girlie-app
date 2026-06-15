/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useCallback } from 'react';
import { professionalAPI } from '../../services/api';
import { getStatusColor, formatDate, formatTime } from '../../utils/helpers';

const ProBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = useCallback(async () => {
    try {
      const data = await professionalAPI.getBookings();
      setBookings(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchBookings(); }, [fetchBookings]);

  const handleStatus = async (id, status) => {
    try {
      await professionalAPI.updateBookingStatus(id, status);
      fetchBookings();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Booking Requests</h1>

      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      ) : bookings.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📋</div>
          <p className="text-gray-500">No booking requests yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b._id} className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-lg">
                      {b.customerId?.profileImage ? (
                        <img src={b.customerId.profileImage} alt="" loading="lazy" className="w-full h-full rounded-full object-cover" />
                      ) : '👤'}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{b.customerId?.name || 'Customer'}</h3>
                      <p className="text-sm text-gray-500">{b.customerId?.phone || ''}</p>
                    </div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(b.status)}`}>
                  {b.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div><span className="text-gray-500">Service:</span><span className="ml-2 text-gray-800 font-medium">{b.serviceId?.name || 'N/A'}</span></div>
                <div><span className="text-gray-500">Price:</span><span className="ml-2 text-gray-800 font-medium">₦{(b.serviceId?.price || 0).toLocaleString()}</span></div>
                <div><span className="text-gray-500">Date:</span><span className="ml-2 text-gray-800">{formatDate(b.date)}</span></div>
                <div><span className="text-gray-500">Time:</span><span className="ml-2 text-gray-800">{formatTime(b.time)}</span></div>
                <div><span className="text-gray-500">Type:</span><span className="ml-2 text-gray-800 capitalize">{b.type}</span></div>
              </div>

              {b.notes && (
                <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600 mb-4">
                  <span className="font-medium text-gray-700">Notes:</span> {b.notes}
                </div>
              )}

              {b.status === 'pending' && (
                <div className="flex gap-3">
                  <button onClick={() => handleStatus(b._id, 'confirmed')}
                    className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 font-medium">Accept</button>
                  <button onClick={() => handleStatus(b._id, 'cancelled')}
                    className="flex-1 border border-red-300 text-red-500 py-2 rounded-lg hover:bg-red-50 font-medium">Reject</button>
                </div>
              )}
              {b.status === 'confirmed' && (
                <button onClick={() => handleStatus(b._id, 'completed')}
                  className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 font-medium">Mark Completed</button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProBookings;
