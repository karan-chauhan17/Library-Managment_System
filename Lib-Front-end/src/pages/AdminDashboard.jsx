// AdminDashboard.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, FileText, CheckCircle2, ShieldCheck, ShieldAlert } from 'lucide-react';
import { getAdminStats } from '../services/adminService';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentBorrows, setRecentBorrows] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      // TODO: Replace with GET /api/admin/stats
      const response = await getAdminStats();
      if (response.success) {
        setStats(response.stats);
        setRecentBorrows(response.recentBorrows);
        setCategories(response.popularCategories);
      }
      setLoading(false);
    };
    fetchStats();
  }, []);

  if (loading || !stats) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-slate-500">Loading admin dashboard metrics...</div>
      </div>
    );
  }

  // Color mappings for legend circles
  const categoryColorClass = {
    "Fiction": "bg-[#2b4bf2]",
    "Self Help": "bg-[#4f46e5]",
    "Programming": "bg-[#10b981]",
    "Science": "bg-[#f59e0b]",
    "Others": "bg-[#94a3b8]"
  };

  return (
    <div className="space-y-8">
      
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
      </div>

      {/* 4 Stat Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1: Total Books */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Books</p>
            <h3 className="text-3xl font-extrabold text-slate-900">{stats.totalBooks.value}</h3>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
              {stats.totalBooks.trend}
            </span>
          </div>
          <div className="p-3 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        {/* Card 2: Total Users */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Users</p>
            <h3 className="text-3xl font-extrabold text-slate-900">{stats.totalUsers.value}</h3>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
              {stats.totalUsers.trend}
            </span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-500 rounded-xl flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Card 3: Books Borrowed */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Books Borrowed</p>
            <h3 className="text-3xl font-extrabold text-slate-900">{stats.booksBorrowed.value}</h3>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
              {stats.booksBorrowed.trend}
            </span>
          </div>
          <div className="p-3 bg-purple-50 text-purple-500 rounded-xl flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        {/* Card 4: Available Books */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Available Books</p>
            <h3 className="text-3xl font-extrabold text-slate-900">{stats.availableBooks.value}</h3>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
              {stats.availableBooks.trend}
            </span>
          </div>
          <div className="p-3 bg-teal-50 text-teal-500 rounded-xl flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Grid: Recent Borrow Records & Popular Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Recent Borrow Records (8/12 cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl shadow-xs p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900">Recent Borrow Records</h3>
              <Link to="/admin/borrows" className="text-sm font-semibold text-[#2b4bf2] hover:text-blue-700">
                View All
              </Link>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-100 text-sm">
                <thead>
                  <tr className="text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th scope="col" className="pb-3 pr-4">User</th>
                    <th scope="col" className="pb-3 px-4">Book</th>
                    <th scope="col" className="pb-3 px-4">Borrow Date</th>
                    <th scope="col" className="pb-3 px-4">Due Date</th>
                    <th scope="col" className="pb-3 pl-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {recentBorrows.map((record) => (
                    <tr key={record.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3.5 pr-4 font-semibold text-slate-800">{record.user.name}</td>
                      <td className="py-3.5 px-4 text-slate-600">{record.book.title}</td>
                      <td className="py-3.5 px-4 text-slate-500">{record.borrowDate}</td>
                      <td className="py-3.5 px-4 text-slate-500">{record.dueDate}</td>
                      <td className="py-3.5 pl-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold ${
                          record.status === 'Issued'
                            ? 'bg-green-50 text-green-700'
                            : 'bg-slate-100 text-slate-500'
                        }`}>
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Popular Categories Donut Chart (4/12 cols) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl shadow-xs p-6 flex flex-col items-center">
          <div className="w-full text-left mb-6">
            <h3 className="text-lg font-bold text-slate-900">Popular Categories</h3>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center w-full gap-6">
            {/* SVG Donut Chart */}
            <div className="relative w-40 h-40 shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                {/* 
                  Radius r = 30. Circumference C = 2 * PI * r = 188.5
                  Fiction: 35% -> stroke-dasharray="66 122.5" offset="0"
                  Self Help: 25% -> stroke-dasharray="47.1 141.4" offset="-66"
                  Programming: 20% -> stroke-dasharray="37.7 150.8" offset="-113.1"
                  Science: 10% -> stroke-dasharray="18.8 169.7" offset="-150.8"
                  Others: 10% -> stroke-dasharray="18.8 169.7" offset="-169.6"
                */}
                <circle cx="50" cy="50" r="30" fill="transparent" stroke="#2b4bf2" strokeWidth="14" strokeDasharray="66 122.5" strokeDashoffset="0" />
                <circle cx="50" cy="50" r="30" fill="transparent" stroke="#4f46e5" strokeWidth="14" strokeDasharray="47.1 141.4" strokeDashoffset="-66" />
                <circle cx="50" cy="50" r="30" fill="transparent" stroke="#10b981" strokeWidth="14" strokeDasharray="37.7 150.8" strokeDashoffset="-113.1" />
                <circle cx="50" cy="50" r="30" fill="transparent" stroke="#f59e0b" strokeWidth="14" strokeDasharray="18.8 169.7" strokeDashoffset="-150.8" />
                <circle cx="50" cy="50" r="30" fill="transparent" stroke="#94a3b8" strokeWidth="14" strokeDasharray="18.8 169.7" strokeDashoffset="-169.6" />
              </svg>
              {/* Inner Circle (Hollow Center) */}
              <div className="absolute inset-6 bg-white rounded-full flex items-center justify-center shadow-inner">
                <span className="text-xs text-slate-400 font-bold">Metrics</span>
              </div>
            </div>

            {/* Chart Legend */}
            <div className="space-y-2.5 w-full sm:w-auto">
              {categories.map((cat) => (
                <div key={cat.name} className="flex items-center justify-between sm:justify-start sm:space-x-3 text-xs">
                  <div className="flex items-center space-x-2">
                    <span className={`w-3 h-3 rounded-full shrink-0 ${categoryColorClass[cat.name] || 'bg-slate-400'}`} />
                    <span className="text-slate-500 font-medium">{cat.name}</span>
                  </div>
                  <span className="font-bold text-slate-800">{cat.value}%</span>
                </div>
              ))}
            </div>
          </div>
          
        </div>

      </div>

    </div>
  );
}
