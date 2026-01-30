import React, { useEffect, useState } from 'react';
import Toast from '../components/Toast.jsx';
import { fetchSubscribers } from '../api.js';

const SubscribersPage = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  useEffect(() => {
    const loadSubscribers = async () => {
      try {
        const data = await fetchSubscribers();
        setSubscribers(data);
      } catch (error) {
        setToast({ message: 'Unable to load subscribers.', type: 'error' });
      }
    };

    loadSubscribers();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">Subscribers</h1>
      <p className="mt-1 text-sm text-slate-500">Newsletter email list.</p>
      <div className="mt-4">
        <Toast message={toast.message} type={toast.type} />
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {subscribers.map((subscriber) => (
              <tr key={subscriber._id} className="border-t border-slate-100">
                <td className="px-4 py-4 font-medium text-slate-900">
                  {subscriber.email}
                </td>
                <td className="px-4 py-4 text-slate-600">
                  {new Date(subscriber.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SubscribersPage;
