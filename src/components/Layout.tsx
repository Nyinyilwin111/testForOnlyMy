import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import '../styles/Layout.css';

const Layout: React.FC = () => {
  return (
    <div className="layout-container">
      <Navbar />
      <div className="layout-body">
        <Sidebar />
        <main className="layout-content">
          <Outlet /> {/* Child routes like Dashboard, Roles, etc. */}
        </main>
      </div>
    </div>
  );
};

export default Layout;
