/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useCallback } from 'react';
import { bookingAPI } from '../services/api';
import { getStatusColor, formatDate, formatTime } from '../utils/helpers';
import ReviewForm from '../components/ReviewForm';

const timeSlots = [
  '09:00', '10:00', '11:00', '12:00', '13:00',
  '14:00', '15:00', '16:00', '17:00',
];

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rescheduleModal, setRescheduleModal] = useState(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');
  const [reviewBooking, setReviewBooking] = useState(null);

  const fetchBookings = useCallback(async () => {
    try {
      const data = await bookingAPI.getMyBookings();
      setBookings(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchBookings(); }, [fetchBookings]);

  const handleCancel = async (id) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await bookingAPI.updateBookingStatus(id, 'cancelled');
      fetchBookings();
    } catch (err) {
      console.error(err);
    }
  };

  const openReschedule = (booking) => {
    setRescheduleModal(booking);
    setNewDate('');
    setNewTime('');
  };

  const handleReschedule = async (e) => {
    e.preventDefault();
    if (!newDate || !newTime) return;
    try {
      await bookingAPI.rescheduleBooking(rescheduleModal._id, { date: newDate, time: newTime });
      setRescheduleModal(null);
      fetchBookings();
    } catch (err) {
      console.error(err);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">My Bookings</h1>

      {bookings.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📅</div>
          <p className="text-gray-500 text-lg">No bookings yet</p>
          <p className="text-gray-400 text-sm mt-2">Browse services and book your first appointment</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => {
            const canCancel = ['pending', 'confirmed', 'rescheduled'].includes(b.status);
            const canReschedule = ['pending', 'confirmed', 'rescheduled'].includes(b.status);

            return (
              <div key={b._id} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-pink-100 rounded-2xl flex items-center justify-center text-2xl">
                      {b.type === 'home' ? '🏠' : '🏪'}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 text-lg">{b.serviceId?.name || b.service?.name || 'Service'}</h3>
                      <p className="text-sm text-gray-500">{b.providerId?.name || b.professional?.name || 'Professional'}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(b.status)}`}>
                    {b.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4 text-sm">
                  <div>
                    <p className="text-gray-400">Date</p>
                    <p className="font-medium text-gray-800">{formatDate(b.date)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Time</p>
                    <p className="font-medium text-gray-800">{formatTime(b.time)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Type</p>
                    <p className="font-medium text-gray-800 capitalize">{b.type === 'salon' ? 'Salon Visit' : 'Home Service'}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Price</p>
                    <p className="font-medium text-pink-500">₦{(b.serviceId?.price || b.service?.price || 0).toLocaleString()}</p>
                  </div>
                </div>

                {b.notes && (
                  <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600 mb-4">
                    <span className="font-medium text-gray-700">Notes:</span> {b.notes}
                  </div>
                )}

                <div className="flex gap-3 border-t border-gray-100 pt-4">
                  {b.status === 'completed' && (
                    <button
                      onClick={() => setReviewBooking(b)}
                      className="flex-1 bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 font-medium text-sm"
                    >
                      Leave Review
                    </button>
                  )}
                  {canReschedule && (
                    <button
                      onClick={() => openReschedule(b)}
                      className="flex-1 border border-pink-300 text-pink-500 py-2 rounded-lg hover:bg-pink-50 font-medium text-sm"
                    >
                      Reschedule
                    </button>
                  )}
                  {canCancel && (
                    <button
                      onClick={() => handleCancel(b._id)}
                      className="flex-1 border border-red-300 text-red-500 py-2 rounded-lg hover:bg-red-50 font-medium text-sm"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {rescheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm mx-4">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Reschedule Booking</h2>
            <p className="text-sm text-gray-500 mb-4">{rescheduleModal.serviceId?.name || rescheduleModal.service?.name} with {rescheduleModal.providerId?.name || rescheduleModal.professional?.name}</p>
            <form onSubmit={handleReschedule} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">New Date</label>
                <input
                  type="date"
                  min={today}
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">New Time</label>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setNewTime(t)}
                      className={`py-2 rounded-lg text-sm ${
                        newTime === t ? 'bg-pink-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={!newDate || !newTime}
                  className="flex-1 bg-pink-500 text-white py-3 rounded-lg font-semibold hover:bg-pink-600 disabled:opacity-50">
                  Confirm
                </button>
                <button type="button" onClick={() => setRescheduleModal(null)}
                  className="flex-1 border border-gray-300 py-3 rounded-lg hover:bg-gray-50">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {reviewBooking && (
        <ReviewForm
          booking={reviewBooking}
          onClose={() => setReviewBooking(null)}
          onSuccess={fetchBookings}
        />
      )}
    </div>
  );
};

export default MyBookings;
