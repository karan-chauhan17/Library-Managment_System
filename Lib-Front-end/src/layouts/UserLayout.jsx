// UserLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function UserLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      {/* Shared User Navigation Bar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Simple Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4">
          &copy; {new Date().getFullYear()} LibraryHub. Smart Library Management System. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
