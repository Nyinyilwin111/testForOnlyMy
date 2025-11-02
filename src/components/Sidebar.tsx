import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = () => {
  const { hasPermission } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="sidebar">
      <h3 className="sidebar-title">Navigation</h3>
      <ul className="sidebar-menu">
        {hasPermission('USER_MANAGEMENT') && (
          <li className={isActive('/users') ? 'active' : ''}>
            <Link to="/users">👥 User Management</Link>
          </li>
        )}

        {hasPermission('ROLE_MANAGEMENT') && (
          <>
            <li className={isActive('/roles') ? 'active' : ''}>
              <Link to="/roles">🧩 Roles</Link>
            </li>
            <li className={isActive('/permissions') ? 'active' : ''}>
              <Link to="/permissions">🔐 Permissions</Link>
            </li>
          </>
        )}

        {hasPermission('SPACE_MANAGEMENT') && (
          <li className={isActive('/space') ? 'active' : ''}>
            <Link to="/space">🏢 Spaces</Link>
          </li>
        )}

        {hasPermission('BOOKING_MANAGEMENT') && (
          <li className={isActive('/booking') ? 'active' : ''}>
            <Link to="/booking">📅 Booking</Link>
          </li>
        )}

        <li className={isActive('/tend') ? 'active' : ''}>
          <Link to="/tend">Tend</Link>
        </li>

        <li className={isActive('/push-message') ? 'active' : ''}>
          <Link to="/push-message">Push Message</Link>
        </li>
      </ul> 
    </aside>
  );
};

export default Sidebar;