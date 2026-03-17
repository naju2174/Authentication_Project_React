import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProfileDetail() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12">
      <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
        <h2 className="text-3xl font-bold text-slate-900 mb-6">Profile Details</h2>

        {user ? (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-500">User ID: </p>
              <p className="text-lg font-medium text-slate-900">{user.id}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Username</p>
              <p className="text-lg font-medium text-slate-900">{user.username || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Role</p>
              <p className="text-lg font-medium text-slate-900">{user.role || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Permissions</p>
              <p className="text-lg font-medium text-slate-900">{(user.permissions || []).join(', ') || 'None'}</p>
            </div>
            <button
              onClick={handleLogout}
              className="w-full mt-4 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-xl transition"
            >
              Logout
            </button>
          </div>
        ) : (
          <p className="text-slate-600">No profile data available. Please login.</p>
        )}
      </div>
    </div>
  );
}
