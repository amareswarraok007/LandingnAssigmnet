import React from 'react';
import { NavLink } from 'react-router-dom';
import Container from './Container.jsx';

const navLinkStyles = ({ isActive }) =>
  `text-sm font-medium ${isActive ? 'text-accent' : 'text-slate-200 hover:text-white'}`;

const Navbar = () => {
  return (
    <div className="sticky top-0 z-30 w-full bg-primary/95 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <NavLink to="/" className="text-lg font-semibold text-white">
          LeadFlow
        </NavLink>
        <div className="flex items-center gap-6">
          <NavLink to="/" className={navLinkStyles}>
            Landing
          </NavLink>
          <NavLink to="/admin/projects" className={navLinkStyles}>
            Admin
          </NavLink>
        </div>
      </Container>
    </div>
  );
};

export default Navbar;
