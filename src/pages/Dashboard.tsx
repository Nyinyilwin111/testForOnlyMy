import React, { useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      console.log('=== DASHBOARD DEBUG ===', user);
    }
  }, [user]);

  return (
    <>
      <h2>Welcome to the Dashboard</h2>
      <div className="user-info card shadow">
        <h3>Your Information</h3>
        <p><strong>Username:</strong> {user?.fullName}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Roles:</strong> {user?.roles.map(role => role.name).join(', ')}</p>
        <p>
          <strong>Permissions:</strong>{' '}
          {user?.roles
            .flatMap(role => role.permissions.map(perm => perm.name))
            .join(', ')}
        </p>
      </div>
    </>
  );
};

export default Dashboard;
