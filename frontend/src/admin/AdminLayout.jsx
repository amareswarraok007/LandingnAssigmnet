import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import Container from '../components/Container.jsx';

const linkStyles = ({ isActive }) =>
  `block rounded-lg px-4 py-2 text-sm font-medium transition ${
    isActive ? 'bg-accent text-white' : 'text-slate-700 hover:bg-slate-100'
  }`;

const AdminLayout = () => {
  return (
    <Container className="py-10">
      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Admin Panel
          </h2>
          <nav className="space-y-2">
            <NavLink to="/admin/projects" className={linkStyles}>
              Projects
            </NavLink>
            <NavLink to="/admin/clients" className={linkStyles}>
              Clients
            </NavLink>
            <NavLink to="/admin/contacts" className={linkStyles}>
              Contacts
            </NavLink>
            <NavLink to="/admin/subscribers" className={linkStyles}>
              Subscribers
            </NavLink>
          </nav>
        </aside>
        <main className="rounded-2xl bg-white p-6 shadow-sm">
          <Outlet />
        </main>
      </div>
    </Container>
  );
};

export default AdminLayout;
