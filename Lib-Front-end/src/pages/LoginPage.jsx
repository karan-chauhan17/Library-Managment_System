// LoginPage.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const emailRegex = /^[^\s@]+@[^\s@]+\.com$/;

    if (!emailRegex.test(email)) {
      setError("Only .com email addresses are allowed");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    try {
      // 🔥 login returns USER from /me API
      const user = await login(email, password);

      if (!user) {
        throw new Error("Login failed");
      }

      // role-based navigation
      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/books");
      }

    } catch (err) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#f8fafc] min-h-[calc(100vh-4rem)] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="bg-[#2b4bf2] text-white p-2.5 rounded-2xl shadow-md">
            <span className="text-xl font-bold">📚</span>
          </div>
        </div>

        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
          Welcome back
        </h2>

        <p className="mt-2 text-center text-sm text-slate-500">
          Sign in to your LibraryHub account
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 border border-slate-200 shadow-sm sm:rounded-2xl sm:px-10">

          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5" />
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Email address
              </label>

              <div className="mt-1 relative">
                <div className="absolute left-3 top-2.5 text-slate-400">
                  <Mail className="h-5 w-5" />
                </div>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 py-2.5 border border-slate-300 rounded-xl"
                  placeholder="name@university.com"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Password
              </label>

              <div className="mt-1 relative">
                <div className="absolute left-3 top-2.5 text-slate-400">
                  <Lock className="h-5 w-5" />
                </div>

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 py-2.5 border border-slate-300 rounded-xl"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-white bg-[#2b4bf2] hover:bg-blue-700"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>

          </form>

          {/* Signup */}
          <div className="mt-6 text-center">
            <Link to="/signup" className="text-blue-600 font-semibold">
              Create account <ArrowRight className="inline w-4 h-4 ml-1" />
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}