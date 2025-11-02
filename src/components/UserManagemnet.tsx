import React, { useState, useEffect } from 'react';
import type { User, Role } from '../types';
import { adminAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';



const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { hasPermission } = useAuth();
  const navigate = useNavigate();
  

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [usersData, rolesData] = await Promise.all([
        adminAPI.getUsers(),
        adminAPI.getRoles()
      ]);
      setUsers(usersData);
      setRoles(rolesData);
    } catch (error) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleAssignment = async (userId: number, roleNames: string[]) => {
    try {
      await adminAPI.assignRolesToUser(userId, roleNames);
      await loadData(); // Refresh data
    } catch (error) {
      setError('Failed to assign roles');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="user-management">
      <h2>User Management</h2>
      <button className="btn-secondary" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>
      <div className="users-list">
        {users.map(user => (
          <div key={user.id} className="user-card">
            <h3>{user.fullName}</h3>
            <p>Email: {user.email}</p>
            <p>Current Roles: {user.roles.map(role => role.name).join(', ')}</p>
            
            {hasPermission('ROLE_MANAGEMENT') && (
              <div className="role-assignment">
                <label>Assign Roles:</label>
                <select
                  multiple
                  value={user.roles.map(role => role.name)}
                  onChange={(e) => {
                    const selectedRoles = Array.from(e.target.selectedOptions, option => option.value);
                    handleRoleAssignment(user.id, selectedRoles);
                  }}
                >
                  {roles.map(role => (
                    <option key={role.id} value={role.name}>
                      {role.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserManagement;