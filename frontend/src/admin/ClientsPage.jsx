import React, { useEffect, useState } from 'react';
import Toast from '../components/Toast.jsx';
import { createClient, fetchClients } from '../api.js';

const ClientsPage = () => {
  const [clients, setClients] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    description: '',
    image: null
  });
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const loadClients = async () => {
    try {
      const data = await fetchClients();
      setClients(data);
    } catch (error) {
      setToast({ message: 'Unable to load clients.', type: 'error' });
    }
  };

  useEffect(() => {
    loadClients();
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type: 'success' }), 3000);
  };

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formData.name || !formData.designation || !formData.description || !formData.image) {
      showToast('Please complete all fields.', 'error');
      return;
    }

    const payload = new FormData();
    payload.append('name', formData.name);
    payload.append('designation', formData.designation);
    payload.append('description', formData.description);
    payload.append('image', formData.image);

    try {
      await createClient(payload);
      showToast('Client added successfully.');
      setFormData({ name: '', designation: '', description: '', image: null });
      loadClients();
    } catch (error) {
      showToast('Unable to add client.', 'error');
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">Clients</h1>
      <p className="mt-1 text-sm text-slate-500">Add new client testimonials and bios.</p>

      <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <input
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
            placeholder="Client name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
            placeholder="Designation"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
          />
        </div>
        <input
          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
          placeholder="Short description"
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
        <input
          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
        />
        <button className="w-fit rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white">
          Add Client
        </button>
        <Toast message={toast.message} type={toast.type} />
      </form>

      <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Designation</th>
              <th className="px-4 py-3">Description</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client._id} className="border-t border-slate-100">
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={client.imageUrl}
                      alt={client.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <span className="font-medium text-slate-900">{client.name}</span>
                  </div>
                </td>
                <td className="px-4 py-4 text-slate-600">{client.designation}</td>
                <td className="px-4 py-4 text-slate-600">{client.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClientsPage;
