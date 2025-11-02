import React, { useState, useEffect } from 'react';
import type { Role, Permission } from '../types';
import { adminAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/RoleManagement.css';

const RoleManagement: React.FC = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [newRole, setNewRole] = useState({ name: '', description: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editingRole, setEditingRole] = useState<number | null>(null);
  const [tempPermissions, setTempPermissions] = useState<string[]>([]);
  const { hasPermission } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [rolesData, permissionsData] = await Promise.all([
        adminAPI.getRoles(),
        adminAPI.getPermissions(),
      ]);
      setRoles(rolesData);
      setPermissions(permissionsData);
      setError('');
    } catch (error) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRole = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const roleToCreate: Omit<Role, 'id'> = {
        name: newRole.name.trim(),
        description: newRole.description.trim(),
        permissions: [],
      };
      await adminAPI.createRole(roleToCreate);
      setNewRole({ name: '', description: '' });
      setSuccess('✅ Role created successfully!');
      await loadData();
    } catch (error: any) {
      setError(error.response?.data || 'Failed to create role');
    }
  };

  const handleDeleteRole = async (roleId: number, roleName: string) => {
    if (!window.confirm(`Are you sure you want to delete "${roleName}"?`)) return;
    setError('');
    setSuccess('');
    try {
      const result = await adminAPI.deleteRole(roleId);
      setSuccess(result || 'Role deleted');
      await loadData();
    } catch (error: any) {
      setError(error.response?.data || 'Failed to delete role');
    }
  };

  const handlePermissionEdit = (role: Role) => {
    setEditingRole(role.id);
    setTempPermissions(role.permissions.map(p => p.name));
  };

  const handlePermissionToggle = (permName: string) => {
    setTempPermissions(prev =>
      prev.includes(permName)
        ? prev.filter(p => p !== permName)
        : [...prev, permName]
    );
  };

  const handlePermissionSave = async (roleId: number) => {
    try {
      await adminAPI.assignPermissionsToRole(roleId, tempPermissions);
      setSuccess('✅ Permissions updated!');
      setEditingRole(null);
      await loadData();
    } catch (error: any) {
      setError(error.response?.data || 'Failed to update permissions');
    }
  };

  const clearMessages = () => {
    setError('');
    setSuccess('');
  };

  if (loading) return <div className="loading">Loading roles and permissions...</div>;

  return (
    <div className="role-management container">
      <div className="header-section">
        <h2>🎛️ Role Management</h2>
        <button className="btn-secondary" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>
      </div>

      {success && (
        <div className="alert success">
          {success} <button onClick={clearMessages}>×</button>
        </div>
      )}
      {error && (
        <div className="alert error">
          {error} <button onClick={clearMessages}>×</button>
        </div>
      )}

      {hasPermission('ROLE_MANAGEMENT') && (
        <div className="create-role card shadow">
          <h3>Create New Role</h3>
          <form onSubmit={handleCreateRole} className="role-form">
            <input
              type="text"
              placeholder="Role name (e.g., SUPERVISOR)"
              value={newRole.name}
              onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Description"
              value={newRole.description}
              onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
              required
            />
            <button type="submit" className="btn-primary">+ Create Role</button>
          </form>
        </div>
      )}

      <div className="roles-list">
        <h3>Existing Roles ({roles.length})</h3>

        {roles.length === 0 ? (
          <p className="no-roles">No roles found. Create one above.</p>
        ) : (
          <div className="roles-grid">
            {roles.map((role) => (
              <div key={role.id} className="role-card card shadow">
                <div className="role-header">
                  <div className="role-title">
                    <h4>{role.name}</h4>
                    {hasPermission('USER_DELETE') && (
                      <button
                        className="btn-danger btn-sm"
                        onClick={() => handleDeleteRole(role.id, role.name)}
                        disabled={['CEO', 'MANAGER', 'STAFF'].includes(role.name)}
                      >
                        {['CEO', 'MANAGER', 'STAFF'].includes(role.name) ? 'Protected' : 'Delete'}
                      </button>
                    )}
                  </div>
                  <p>{role.description}</p>
                </div>

                <div className="role-permissions">
                  <h5>Permissions</h5>

                  {editingRole === role.id ? (
                    <div className="permissions-edit">
                      {permissions.map((perm) => (
                        <label key={perm.id} className="checkbox-item">
                          <input
                            type="checkbox"
                            checked={tempPermissions.includes(perm.name)}
                            onChange={() => handlePermissionToggle(perm.name)}
                          />
                          <span>{perm.name}</span>
                        </label>
                      ))}

                      <div className="edit-actions">
                        <button
                          className="btn-primary btn-sm"
                          onClick={() => handlePermissionSave(role.id)}
                        >
                          Save
                        </button>
                        <button
                          className="btn-secondary btn-sm"
                          onClick={() => setEditingRole(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="permissions-tags">
                      {role.permissions.length === 0 ? (
                        <p className="no-permissions">No permissions assigned</p>
                      ) : (
                        role.permissions.map((p) => (
                          <span key={p.id} className="permission-tag">{p.name}</span>
                        ))
                      )}
                    </div>
                  )}
                </div>

                {hasPermission('ROLE_MANAGEMENT') && editingRole !== role.id && (
                  <button
                    className="btn-outline btn-sm"
                    onClick={() => handlePermissionEdit(role)}
                  >
                    Manage Permissions
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RoleManagement;
