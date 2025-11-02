import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import logo from '../assets/sgh-logo-bg-remove.png'; // import the logo

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      {/* Logo and App Title */}
      <div className="navbar-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <img src={logo} alt="SGH Logo" style={{ height: '40px', width: 'auto' }} />
        <span style={{ fontFamily: 'cursive', fontSize: '1.3rem' }}>𝓢𝓮𝓲𝓷 𝓖𝓪𝔂 𝓱𝓪𝓻</span>
      </div>

      {/* User info and logout */}
      <div className="nav-items">
        <span className="user-greeting">Welcome, {user?.fullName}</span>
        <button className="btn-logout" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
