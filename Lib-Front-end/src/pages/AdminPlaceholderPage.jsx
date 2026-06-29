// AdminPlaceholderPage.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';
import { Settings, FolderOpen, BarChart3 } from 'lucide-react';

export default function AdminPlaceholderPage() {
  const location = useLocation();
  const path = location.pathname;

  let title = "Settings";
  let Icon = Settings;
  let desc = "Configure application-wide parameters and variables";

  if (path.includes('categories')) {
    title = "Manage Categories";
    Icon = FolderOpen;
    desc = "Organize library books into fiction, programming, science, etc.";
  } else if (path.includes('reports')) {
    title = "Activity Reports";
    Icon = BarChart3;
    desc = "Export metrics, download audit checklists, and view charts";
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm text-center py-20 max-w-2xl mx-auto space-y-4">
      <div className="mx-auto bg-slate-50 text-[#2b4bf2] w-16 h-16 rounded-2xl flex items-center justify-center border border-slate-100 shadow-xs">
        <Icon className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-bold text-slate-800 tracking-tight">{title}</h2>
      <p className="text-slate-500 text-sm max-w-sm mx-auto">{desc}</p>
      
      <div className="pt-4">
        <span className="inline-flex items-center px-3 py-1 rounded bg-amber-50 text-amber-700 border border-amber-100 text-xs font-semibold uppercase tracking-wider">
          Feature Under Construction
        </span>
      </div>
    </div>
  );
}
