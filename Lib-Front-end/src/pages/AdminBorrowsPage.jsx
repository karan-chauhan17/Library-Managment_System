// AdminBorrowsPage.jsx
import React, { useEffect, useState } from 'react';
import { Search, ClipboardList } from 'lucide-react';
import { getAllBorrowsAdmin } from '../services/adminService';

export default function AdminBorrowsPage() {
  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchBorrows();
  }, []);

  const fetchBorrows = async () => {
    setLoading(true);
    // TODO: Replace with GET /api/admin/borrows
    const response = await getAllBorrowsAdmin();
    if (response.success) {
      setBorrows(response.borrows);
    }
    setLoading(false);
  };

  const filteredBorrows = borrows.filter(b => 
    b.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Borrow History Records</h1>
          <p className="text-slate-500 text-sm">Review full activity logs of issued and returned books</p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72 shrink-0">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search by student or book..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2b4bf2] focus:border-[#2b4bf2] text-sm"
          />
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="text-slate-500 text-center py-12 bg-white border border-slate-200 rounded-2xl">Loading borrow logs database...</div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 text-sm text-slate-700">
              <thead>
                <tr className="bg-slate-50 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th scope="col" className="px-6 py-4">Student</th>
                  <th scope="col" className="px-6 py-4">Book Title</th>
                  <th scope="col" className="px-6 py-4">Borrow Date</th>
                  <th scope="col" className="px-6 py-4">Due Date</th>
                  <th scope="col" className="px-6 py-4">Status</th>
                  <th scope="col" className="px-6 py-4">Returned Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {filteredBorrows.length > 0 ? (
                  filteredBorrows.map((record) => (
                    <tr key={record.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* User Info */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <span className="font-semibold text-slate-800 block">{record.user.name}</span>
                          <span className="text-xs text-slate-400 block">{record.user.email}</span>
                        </div>
                      </td>

                      {/* Book Title */}
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-700">
                        {record.book.title}
                      </td>

                      {/* Borrow Date */}
                      <td className="px-6 py-4 whitespace-nowrap text-slate-500 font-medium">
                        {record.borrowDate}
                      </td>

                      {/* Due Date */}
                      <td className="px-6 py-4 whitespace-nowrap text-slate-500 font-medium">
                        {record.dueDate}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold ${
                          record.status === 'Issued'
                            ? 'bg-green-50 text-green-700 border border-green-100'
                            : 'bg-slate-100 text-slate-500 border border-slate-200'
                        }`}>
                          {record.status}
                        </span>
                      </td>

                      {/* Return Date */}
                      <td className="px-6 py-4 whitespace-nowrap text-slate-500 font-medium">
                        {record.returnDate || <span className="text-slate-400 italic text-xs">Active (Not Returned)</span>}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-slate-400">
                      No borrow records found matching your search query.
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
