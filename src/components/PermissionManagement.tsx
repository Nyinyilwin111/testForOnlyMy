import React, { useState, useEffect } from 'react';
import type { Permission } from '../types';
import { adminAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/PermissionManagement.css';

const PermissionManagement: React.FC = () => {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [selectedPermissions, setSelectedPermissions] = useState<number[]>([]);
  const [newPermission, setNewPermission] = useState({ name: '', description: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { hasPermission } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadPermissions();
  }, []);

  const loadPermissions = async () => {
    try {
      const permissionsData = await adminAPI.getPermissions();
      setPermissions(permissionsData);
      setError('');
    } catch {
      setError('Failed to load permissions');
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePermission = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await adminAPI.createPermission(newPermission);
      setNewPermission({ name: '', description: '' });
      setSuccess('✅ Permission created successfully!');
      await loadPermissions();
    } catch (error: any) {
      setError(error.response?.data || 'Failed to create permission');
    }
  };

  const toggleSelect = (id: number) => {
    setSelectedPermissions((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
    );
  };

  const handleDeleteSelected = async () => {
    if (selectedPermissions.length === 0) return;
    if (!window.confirm(`Are you sure you want to delete ${selectedPermissions.length} selected permissions?`)) {
      return;
    }
    for (const id of selectedPermissions) {
      try {
        await adminAPI.deletePermission(id);
      } catch {
        setError('Some permissions failed to delete');
      }
    }
    setSuccess('🗑 Selected permissions deleted successfully!');
    setSelectedPermissions([]);
    await loadPermissions();
  };

  if (loading) return <div className="loading">Loading permissions...</div>;

  return (
    <div className="permission-page">
      <div className="header-bar">
        <h2>Permission Management</h2>
        <button className="btn-secondary" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>
      </div>

      {/* Feedback Messages */}
      {success && (
        <div className="alert success">
          {success}
          <button onClick={() => setSuccess('')} className="close-btn">×</button>
        </div>
      )}
      {error && (
        <div className="alert error">
          {error}
          <button onClick={() => setError('')} className="close-btn">×</button>
        </div>
      )}

      {/* Create Permission */}
      {hasPermission('ROLE_MANAGEMENT') && (
        <form onSubmit={handleCreatePermission} className="create-form">
          <input
            type="text"
            placeholder="Permission Name (e.g. USER_EDIT)"
            value={newPermission.name}
            onChange={(e) => setNewPermission({ ...newPermission, name: e.target.value.toUpperCase() })}
            required
          />
          <input
            type="text"
            placeholder="Description (e.g. Edit user details)"
            value={newPermission.description}
            onChange={(e) => setNewPermission({ ...newPermission, description: e.target.value })}
            required
          />
          <button type="submit" className="btn-primary">+ Create</button>
        </form>
      )}

      {/* Permission List */}
      <div className="permission-list-container">
        <div className="list-header">
          <h3>Existing Permissions ({permissions.length})</h3>
          {selectedPermissions.length > 0 && hasPermission('ROLE_MANAGEMENT') && (
            <button className="btn-danger" onClick={handleDeleteSelected}>
              🗑 Delete Selected ({selectedPermissions.length})
            </button>
          )}
        </div>

        {permissions.length === 0 ? (
          <p className="empty-state">No permissions found. Create one above.</p>
        ) : (
          <table className="permission-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {permissions.map((perm) => (
                <tr
                  key={perm.id}
                  onClick={() => toggleSelect(perm.id)}
                  className={selectedPermissions.includes(perm.id) ? 'selected' : ''}
                >
                  <td>{perm.name}</td>
                  <td>{perm.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default PermissionManagement;
