// App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Layouts
import UserLayout from './layouts/UserLayout';
import AdminLayout from './layouts/AdminLayout';

// User Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import BrowseBooksPage from './pages/BrowseBooksPage';
import BookDetailsPage from './pages/BookDetailsPage';
import BorrowedBooksPage from './pages/BorrowedBooksPage';
import ProfilePage from './pages/ProfilePage';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminBooksPage from './pages/AdminBooksPage';
import AdminUsersPage from './pages/AdminUsersPage';
import AdminBorrowsPage from './pages/AdminBorrowsPage';
import AdminPlaceholderPage from './pages/AdminPlaceholderPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          
          {/* Student/User Facing Routes */}
          <Route path="/" element={<UserLayout />}>
            <Route index element={<LandingPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="signup" element={<SignupPage />} />
            <Route path="books" element={<BrowseBooksPage />} />
            <Route path="book/:id" element={<BookDetailsPage />} />
            <Route path="borrowed" element={<BorrowedBooksPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* Admin Specific Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="books" element={<AdminBooksPage />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="borrows" element={<AdminBorrowsPage />} />
            
            {/* Inactive Admin Placeholders */}
            <Route path="categories" element={<AdminPlaceholderPage />} />
            <Route path="reports" element={<AdminPlaceholderPage />} />
            <Route path="settings" element={<AdminPlaceholderPage />} />
          </Route>

          {/* Fallback Catch-All Route */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
