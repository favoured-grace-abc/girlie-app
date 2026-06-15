import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const timeSlots = [
  '09:00', '10:00', '11:00', '12:00', '13:00',
  '14:00', '15:00', '16:00', '17:00',
];

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [form, setForm] = useState({
    date: '',
    time: '',
    type: 'salon',
    location: user?.address || '',
    notes: '',
  });
  const [step, setStep] = useState(1);

  const handleNext = () => {
    if (step === 1 && form.date && form.time) setStep(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/payment', {
      state: {
        booking: {
          ...form,
          serviceId: id,
          name: user?.name,
          email: user?.email,
          phone: user?.phone,
        },
      },
    });
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Book Appointment</h1>

      <div className="bg-pink-50 rounded-2xl p-4 mb-6 flex items-center gap-3">
        <div className="w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center text-xl font-bold text-pink-700">
          {user?.name?.charAt(0) || '👤'}
        </div>
        <div className="text-sm">
          <p className="font-semibold text-gray-800">{user?.name || 'User'}</p>
          <p className="text-gray-500">{user?.email}</p>
          {user?.phone && <p className="text-gray-400 text-xs">{user.phone}</p>}
        </div>
      </div>

      {step === 1 && (
        <div className="bg-white rounded-2xl p-6 shadow-sm space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Select Date</label>
            <input
              type="date"
              min={today}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Select Time</label>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((t) => (
                <button
                  key={t}
                  onClick={() => setForm({ ...form, time: t })}
                  className={`py-3 rounded-lg text-sm font-medium ${
                    form.time === t
                      ? 'bg-pink-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Service Type</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setForm({ ...form, type: 'salon' })}
                className={`py-4 rounded-xl text-center ${
                  form.type === 'salon'
                    ? 'bg-pink-500 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                🏪 Salon Visit
              </button>
              <button
                onClick={() => setForm({ ...form, type: 'home' })}
                className={`py-4 rounded-xl text-center ${
                  form.type === 'home'
                    ? 'bg-pink-500 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                🏠 Home Service
              </button>
            </div>
          </div>

          <button
            onClick={handleNext}
            disabled={!form.date || !form.time}
            className="w-full bg-pink-500 text-white py-4 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-pink-600"
          >
            Continue
          </button>
        </div>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm space-y-6">
          {form.type === 'home' && (
            <div>
              <label className="block text-gray-700 font-medium mb-2">Your Address</label>
              <input
                type="text"
                placeholder="Enter your address"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-gray-700 font-medium mb-2">Notes (Optional)</label>
            <textarea
              placeholder="Any special requests..."
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 h-24 resize-none"
            />
          </div>

          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(1)} className="flex-1 border border-gray-300 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-50">
              Back
            </button>
            <button type="submit" className="flex-1 bg-pink-500 text-white py-4 rounded-xl font-semibold hover:bg-pink-600">
              Proceed to Payment
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Booking;
