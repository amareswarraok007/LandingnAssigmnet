import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import LandingPage from './pages/LandingPage.jsx';
import AdminLayout from './admin/AdminLayout.jsx';
import ProjectsPage from './admin/ProjectsPage.jsx';
import ClientsPage from './admin/ClientsPage.jsx';
import ContactsPage from './admin/ContactsPage.jsx';
import SubscribersPage from './admin/SubscribersPage.jsx';

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="clients" element={<ClientsPage />} />
          <Route path="contacts" element={<ContactsPage />} />
          <Route path="subscribers" element={<SubscribersPage />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
