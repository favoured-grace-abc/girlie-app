/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useCallback } from 'react';
import { professionalAPI } from '../../services/api';
import { serviceAPI } from '../../services/api';

const defaultCategories = ['hair', 'makeup', 'nails', 'manicure', 'pedicure', 'other'];

const ProServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', category: 'hair', price: '', duration: '' });

  const fetchServices = useCallback(async () => {
    try {
      const data = await professionalAPI.getMyServices();
      setServices(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchServices(); }, [fetchServices]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await serviceAPI.updateService(editing._id, { ...form, price: Number(form.price), duration: Number(form.duration) || undefined });
      } else {
        await serviceAPI.createService({ ...form, price: Number(form.price), duration: Number(form.duration) || undefined });
      }
      setShowForm(false);
      setEditing(null);
      setForm({ name: '', description: '', category: 'hair', price: '', duration: '' });
      fetchServices();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (service) => {
    setEditing(service);
    setForm({
      name: service.name,
      description: service.description || '',
      category: service.category,
      price: service.price.toString(),
      duration: service.duration?.toString() || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this service?')) return;
    try {
      await serviceAPI.deleteService(id);
      fetchServices();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">My Services</h1>
        <button
          onClick={() => { setShowForm(true); setEditing(null); setForm({ name: '', description: '', category: 'hair', price: '', duration: '' }); }}
          className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600"
        >
          Add Service
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <h2 className="text-xl font-bold text-gray-800 mb-4">{editing ? 'Edit Service' : 'New Service'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Service Name" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" required />
              <textarea placeholder="Description" value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 h-20 resize-none" />
              <select value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500">
                {defaultCategories.map((c) => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
              <div className="flex gap-3">
                <input type="number" placeholder="Price (₦)" value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" required />
                <input type="number" placeholder="Duration (min)" value={form.duration}
                  onChange={(e) => setForm({ ...form, duration: e.target.value })}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600">
                  {editing ? 'Update' : 'Create'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-50">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Name</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Category</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Price</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Duration</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr><td colSpan={5} className="px-6 py-12 text-center text-gray-500">Loading...</td></tr>
            ) : services.length === 0 ? (
              <tr><td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                <p className="mb-2">No services yet</p>
                <button onClick={() => setShowForm(true)} className="text-pink-500 hover:underline text-sm">Add your first service</button>
              </td></tr>
            ) : services.map((s) => (
              <tr key={s._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-800">{s.name}</td>
                <td className="px-6 py-4"><span className="px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700 capitalize">{s.category}</span></td>
                <td className="px-6 py-4 text-sm">₦{s.price.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{s.duration ? `${s.duration} min` : '—'}</td>
                <td className="px-6 py-4 flex gap-2">
                  <button onClick={() => handleEdit(s)} className="text-blue-500 hover:text-blue-700 text-sm font-medium">Edit</button>
                  <button onClick={() => handleDelete(s._id)} className="text-red-500 hover:text-red-700 text-sm font-medium">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProServices;
