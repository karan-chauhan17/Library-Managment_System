// AdminUsersPage.jsx
import React, { useEffect, useState } from 'react';
import { Search, UserCheck, ShieldAlert } from 'lucide-react';
import { getAllUsersAdmin } from '../services/adminService';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    // TODO: Replace with GET /api/admin/users
    const response = await getAllUsersAdmin();
    if (response.success) {
      setUsers(response.users);
    }
    setLoading(false);
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Manage Users</h1>
          <p className="text-slate-500 text-sm">View and manage registered student accounts</p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72 shrink-0">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2b4bf2] focus:border-[#2b4bf2] text-sm"
          />
        </div>
      </div>

      {/* Users Table */}
      {loading ? (
        <div className="text-slate-500 text-center py-12 bg-white border border-slate-200 rounded-2xl">Loading users list...</div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 text-sm text-slate-700">
              <thead>
                <tr className="bg-slate-50 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th scope="col" className="px-6 py-4">User Details</th>
                  <th scope="col" className="px-6 py-4">Role</th>
                  <th scope="col" className="px-6 py-4">Join Date</th>
                  <th scope="col" className="px-6 py-4">Active Borrows</th>
                  <th scope="col" className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Name & Email */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <span className="font-semibold text-slate-800 block">{user.name}</span>
                          <span className="text-xs text-slate-400 block">{user.email}</span>
                        </div>
                      </td>

                      {/* Role */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="capitalize text-xs font-medium text-slate-500">
                          {user.role}
                        </span>
                      </td>

                      {/* Join Date */}
                      <td className="px-6 py-4 whitespace-nowrap text-slate-500 font-medium">
                        {user.joinDate}
                      </td>

                      {/* Active Borrows */}
                      <td className="px-6 py-4 whitespace-nowrap text-slate-500 font-medium">
                        {user.borrowCount}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded text-xs font-semibold ${
                          user.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-red-50 text-red-700'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                          <span>{user.status}</span>
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-slate-400">
                      No users found matching your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
