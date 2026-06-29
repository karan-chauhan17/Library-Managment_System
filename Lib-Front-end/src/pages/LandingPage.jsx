// LandingPage.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BookOpen, Users, Layers, Clock, Star, ArrowRight } from 'lucide-react';
import { getFeaturedBooks } from '../services/bookService';

export default function LandingPage() {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBooks = async () => {
      // TODO: Replace with GET /api/books/featured
      const response = await getFeaturedBooks();
      if (response.success) {
        setFeaturedBooks(response.books);
      }
    };
    fetchBooks();
  }, []);

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 text-[#2b4bf2] px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide">
              <span>📚 Welcome to LibraryHub</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Manage, Borrow <br />
              and <span className="text-[#2b4bf2]">Return Books</span> <br />
              Easily
            </h1>
            
            <p className="text-lg text-slate-500 max-w-lg leading-relaxed">
              A smart library management system designed for students, by students.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => navigate('/books')}
                className="bg-[#2b4bf2] hover:bg-blue-700 text-white font-semibold px-6 py-3.5 rounded-xl shadow-sm transition-colors text-sm"
              >
                Browse Books
              </button>
              <button
                onClick={() => navigate('/signup')}
                className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold px-6 py-3.5 rounded-xl transition-colors text-sm"
              >
                Get Started
              </button>
            </div>
          </div>
          
          {/* Hero Illustration */}
          <div className="flex justify-center lg:justify-end">
            <svg viewBox="0 0 500 400" className="w-full max-w-md md:max-w-lg h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Floor/Ground Shadow */}
              <ellipse cx="250" cy="350" rx="200" ry="15" fill="#e2e8f0" opacity="0.8" />
              
              {/* Bookshelf Background */}
              <rect x="320" y="80" width="130" height="270" rx="8" fill="#e2e8f0" />
              <rect x="330" y="90" width="110" height="250" rx="4" fill="#ffffff" />
              {/* Shelf Planks */}
              <line x1="330" y1="160" x2="440" y2="160" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
              <line x1="330" y1="240" x2="440" y2="240" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
              <line x1="330" y1="310" x2="440" y2="310" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
              
              {/* Books on Shelf */}
              {/* Top Shelf */}
              <rect x="340" y="110" width="15" height="50" fill="#3b82f6" rx="2" />
              <rect x="358" y="105" width="18" height="55" fill="#2b4bf2" rx="2" />
              <path d="M379 120 L395 110 L410 150 L394 160 Z" fill="#f59e0b" />
              
              {/* Middle Shelf */}
              <rect x="345" y="180" width="20" height="60" fill="#10b981" rx="2" />
              <rect x="368" y="190" width="14" height="50" fill="#a855f7" rx="2" />
              <rect x="385" y="175" width="22" height="65" fill="#f43f5e" rx="2" />
              
              {/* Bottom Shelf */}
              <rect x="340" y="260" width="16" height="50" fill="#64748b" rx="2" />
              <rect x="359" y="250" width="20" height="60" fill="#3b82f6" rx="2" />
              <rect x="382" y="255" width="18" height="55" fill="#84cc16" rx="2" />

              {/* Plant Pot next to Shelf */}
              <path d="M410 350 L430 350 L435 315 L405 315 Z" fill="#64748b" />
              <path d="M420 315 Q435 290 425 270 Q410 290 420 315 Z" fill="#22c55e" />
              <path d="M415 315 Q400 295 408 275 Q420 295 415 315 Z" fill="#10b981" />
              <path d="M425 315 Q445 300 438 280 Q425 300 425 315 Z" fill="#15803d" />

              {/* Reading Person */}
              {/* Body Sitting */}
              <path d="M120 350 L270 350 L290 280 L230 250 L195 290 Z" fill="#cbd5e1" opacity="0.3" />
              {/* Legs (Jeans) */}
              <path d="M110 350 Q160 360 210 350 Q235 330 270 285 L285 295 Q240 350 200 362 Q150 362 110 350 Z" fill="#1e3a8a" />
              {/* Shoes */}
              <path d="M90 348 Q100 335 112 342 L115 352 Q105 358 90 348 Z" fill="#1e293b" />
              {/* Torso (Shirt) */}
              <path d="M220 230 C190 230 180 260 195 300 C210 320 240 310 250 290 C260 270 250 230 220 230 Z" fill="#2b4bf2" />
              {/* Head & Neck */}
              <rect x="220" y="170" width="10" height="20" fill="#fbcfe8" rx="2" />
              <circle cx="225" cy="155" r="22" fill="#fbcfe8" />
              {/* Hair */}
              <path d="M200 150 C200 130 240 120 250 145 C252 150 250 165 240 170 C242 160 240 145 225 142 C210 140 203 148 200 150 Z" fill="#0f172a" />
              {/* Glasses */}
              <circle cx="218" cy="155" r="5" stroke="#0f172a" strokeWidth="1.5" />
              <circle cx="228" cy="155" r="5" stroke="#0f172a" strokeWidth="1.5" />
              <line x1="220" y1="155" x2="226" y2="155" stroke="#0f172a" strokeWidth="1.5" />
              {/* Arms holding book */}
              <path d="M190 270 Q160 250 175 220 L185 225 Q170 250 195 270 Z" fill="#2b4bf2" opacity="0.9" />
              <path d="M230 270 Q265 250 250 220 L240 225 Q255 250 220 270 Z" fill="#2b4bf2" />
              {/* Hands */}
              <circle cx="178" cy="222" r="5" fill="#fbcfe8" />
              <circle cx="245" cy="222" r="5" fill="#fbcfe8" />
              
              {/* Open Book */}
              <path d="M178 222 L210 232 L242 222 L245 200 L210 208 L175 200 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
              <path d="M210 232 L210 208" stroke="#cbd5e1" strokeWidth="1.5" />
              <path d="M185 207 H202 M185 212 H202 M185 217 H200 M218 207 H235 M218 212 H235 M218 217 H233" stroke="#94a3b8" strokeWidth="1" />
              
              {/* Book Stack supporting the person */}
              <rect x="250" y="325" width="60" height="12" rx="2" fill="#10b981" />
              <rect x="245" y="337" width="70" height="13" rx="2" fill="#f59e0b" />
              {/* Spines of stack */}
              <path d="M250 325 H255 V337 H250 Z" fill="#ffffff" opacity="0.8" />
              <path d="M245 337 H251 V350 H245 Z" fill="#ffffff" opacity="0.8" />
            </svg>
          </div>
        </div>
        
        {/* Stats Strip */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 items-center">
            
            {/* Stat 1 */}
            <div className="flex items-center space-x-4 px-2">
              <div className="p-3 bg-blue-50 text-[#2b4bf2] rounded-xl flex items-center justify-center shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-900">1000+</div>
                <div className="text-xs sm:text-sm text-slate-500">Books Available</div>
              </div>
            </div>
            
            {/* Stat 2 */}
            <div className="flex items-center space-x-4 px-2 md:border-l border-slate-200">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-900">500+</div>
                <div className="text-xs sm:text-sm text-slate-500">Active Students</div>
              </div>
            </div>
            
            {/* Stat 3 */}
            <div className="flex items-center space-x-4 px-2 md:border-l border-slate-200">
              <div className="p-3 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center shrink-0">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-900">50+</div>
                <div className="text-xs sm:text-sm text-slate-500">Categories</div>
              </div>
            </div>
            
            {/* Stat 4 */}
            <div className="flex items-center space-x-4 px-2 md:border-l border-slate-200">
              <div className="p-3 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-900">24/7</div>
                <div className="text-xs sm:text-sm text-slate-500">Support</div>
              </div>
            </div>
            
          </div>
        </div>
        
        {/* Featured Books Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">Featured Books</h2>
            <Link
              to="/books"
              className="text-xs font-semibold text-slate-600 border border-slate-200 bg-white hover:bg-slate-50 py-1.5 px-3 rounded-lg transition-colors flex items-center space-x-1.5"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {featuredBooks.map((book) => (
              <Link
                key={book.id}
                to={`/book/${book.id}`}
                className="group block bg-white border border-slate-100 rounded-xl p-3 shadow-xs hover:shadow-md transition-shadow duration-200"
              >
                {/* Cover container */}
                <div className="aspect-[3/4] rounded-lg overflow-hidden bg-slate-50 border border-slate-200 mb-3 flex items-center justify-center p-1.5">
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                {/* Text Info */}
                <div className="space-y-1">
                  <h3 className="font-semibold text-xs text-slate-900 line-clamp-1 group-hover:text-[#2b4bf2] transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-[10px] text-slate-500 line-clamp-1">
                    {book.author}
                  </p>
                  
                  {/* Rating */}
                  <div className="flex items-center text-amber-500 space-x-0.5 pt-0.5">
                    <Star className="w-3 h-3 fill-current shrink-0" />
                    <span className="text-[10px] font-bold text-slate-600">{book.rating}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
