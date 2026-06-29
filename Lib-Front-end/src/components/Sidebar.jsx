// Sidebar.jsx
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  ClipboardList, 
  FolderOpen, 
  BarChart3, 
  Settings, 
  LogOut,
  Book
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    // TODO: Replace with POST /api/auth/logout
    logout();
    navigate('/');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Books', path: '/admin/books', icon: BookOpen },
    { name: 'Users', path: '/admin/users', icon: Users },
    { name: 'Borrow Records', path: '/admin/borrows', icon: ClipboardList },
    { name: 'Categories', path: '/admin/categories', icon: FolderOpen },
    { name: 'Reports', path: '/admin/reports', icon: BarChart3 },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <aside className="w-64 bg-[#111c3a] text-slate-300 flex flex-col min-h-screen shrink-0 border-r border-slate-800">
      
      {/* Sidebar Logo */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <Link to="/" className="flex items-center space-x-2.5">
          <div className="bg-[#2b4bf2] text-white p-1.5 rounded-lg flex items-center justify-center">
            <Book className="w-5 h-5" />
          </div>
          <span className="text-lg font-bold text-white tracking-tight">LibraryHub Admin</span>
        </Link>
      </div>

      {/* Sidebar Menu Items */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {menuItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                active 
                  ? 'bg-[#2b4bf2] text-white' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer / Logout */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-400 hover:bg-red-950 hover:text-red-400 transition-colors text-left"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          <span>Logout</span>
        </button>
      </div>

    </aside>
  );
}
