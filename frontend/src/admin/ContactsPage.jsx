import React, { useEffect, useState } from 'react';
import Toast from '../components/Toast.jsx';
import { fetchContacts } from '../api.js';

const ContactsPage = () => {
  const [contacts, setContacts] = useState([]);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  useEffect(() => {
    const loadContacts = async () => {
      try {
        const data = await fetchContacts();
        setContacts(data);
      } catch (error) {
        setToast({ message: 'Unable to load contacts.', type: 'error' });
      }
    };

    loadContacts();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">Contacts</h1>
      <p className="mt-1 text-sm text-slate-500">Recent contact submissions.</p>
      <div className="mt-4">
        <Toast message={toast.message} type={toast.type} />
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Mobile</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr key={contact._id} className="border-t border-slate-100">
                <td className="px-4 py-4 font-medium text-slate-900">
                  {contact.fullName}
                </td>
                <td className="px-4 py-4 text-slate-600">{contact.email}</td>
                <td className="px-4 py-4 text-slate-600">{contact.mobile}</td>
                <td className="px-4 py-4 text-slate-600">{contact.city}</td>
                <td className="px-4 py-4 text-slate-600">
                  {new Date(contact.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ContactsPage;
