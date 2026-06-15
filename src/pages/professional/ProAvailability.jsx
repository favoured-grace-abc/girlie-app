/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useCallback } from 'react';
import { professionalAPI } from '../../services/api';
import { userAPI } from '../../services/api';

const ProAvailability = () => {
  const [availability, setAvailability] = useState({
    workingHours: { start: '09:00', end: '18:00' },
    unavailableDates: [],
  });
  const [newUnavailableDate, setNewUnavailableDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const fetchAvailability = useCallback(async () => {
    try {
      const data = await userAPI.getProfile();
      if (data.availability) {
        setAvailability(data.availability);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAvailability(); }, [fetchAvailability]);

  const handleSave = async () => {
    setSaving(true);
    setMessage('');
    try {
      await professionalAPI.updateAvailability(availability);
      setMessage('Availability saved successfully');
    } catch (err) {
      setMessage('Failed to save: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const addUnavailableDate = () => {
    if (!newUnavailableDate) return;
    setAvailability((prev) => ({
      ...prev,
      unavailableDates: [...prev.unavailableDates, newUnavailableDate],
    }));
    setNewUnavailableDate('');
  };

  const removeUnavailableDate = (date) => {
    setAvailability((prev) => ({
      ...prev,
      unavailableDates: prev.unavailableDates.filter((d) => d !== date),
    }));
  };

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>;

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Availability</h1>

      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-6">
        <h2 className="font-semibold text-gray-800">Working Hours</h2>
        <div className="flex gap-4 items-center">
          <div>
            <label className="block text-sm text-gray-500 mb-1">Start</label>
            <input
              type="time"
              value={availability.workingHours.start}
              onChange={(e) => setAvailability((prev) => ({ ...prev, workingHours: { ...prev.workingHours, start: e.target.value } }))}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>
          <span className="text-gray-400 mt-6">to</span>
          <div>
            <label className="block text-sm text-gray-500 mb-1">End</label>
            <input
              type="time"
              value={availability.workingHours.end}
              onChange={(e) => setAvailability((prev) => ({ ...prev, workingHours: { ...prev.workingHours, end: e.target.value } }))}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
        <h2 className="font-semibold text-gray-800">Unavailable Dates</h2>
        <div className="flex gap-2">
          <input
            type="date"
            value={newUnavailableDate}
            onChange={(e) => setNewUnavailableDate(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            min={new Date().toISOString().split('T')[0]}
          />
          <button onClick={addUnavailableDate} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 font-medium">Add</button>
        </div>
        {availability.unavailableDates.length > 0 ? (
          <div className="space-y-2">
            {availability.unavailableDates.map((date) => (
              <div key={date} className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-2">
                <span className="text-gray-700">{new Date(date).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</span>
                <button onClick={() => removeUnavailableDate(date)} className="text-red-500 hover:text-red-700 text-sm">Remove</button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-sm">No unavailable dates set</p>
        )}
      </div>

      {message && (
        <div className={`p-3 rounded-lg text-sm ${message.includes('success') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
          {message}
        </div>
      )}

      <button
        onClick={handleSave}
        disabled={saving}
        className="w-full bg-pink-500 text-white py-3 rounded-xl font-semibold hover:bg-pink-600 disabled:opacity-50"
      >
        {saving ? 'Saving...' : 'Save Availability'}
      </button>
    </div>
  );
};

export default ProAvailability;
