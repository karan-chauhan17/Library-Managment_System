// BrowseBooksPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Book, Code, Heart, Atom, Landmark, Briefcase, Layers, ShieldCheck, ShieldAlert } from 'lucide-react';
import { getBooks } from '../services/bookService';
import { borrowBook } from '../services/borrowService';
import { useAuth } from '../context/AuthContext';
import BookCard from '../components/BookCard';

export default function BrowseBooksPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [books, setBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const [page, setPage] = useState(1);
const [totalPages, setTotalPages] = useState(1);

  // Category list with corresponding icons matching screenshot 3
  const categories = [
    { name: 'All', icon: Layers },
    { name: 'Fiction', icon: Book },
    { name: 'Programming', icon: Code },
    { name: 'Self Help', icon: Heart },
    { name: 'Science', icon: Atom },
    { name: 'History', icon: Landmark },
    { name: 'Business', icon: Briefcase }
  ];

 useEffect(() => {
  fetchBooks();
}, [searchQuery, selectedCategory, page]);

 const fetchBooks = async () => {
  const response = await getBooks({
    search: searchQuery,
    category: selectedCategory,
    page
  });
 
  if (response.success) {
    setBooks(response.books);
    setTotalPages(response.totalPages || 1);
  }
};

  const handleBorrow = async (bookId) => {
    if (!user) {
      // Redirect to login if not authenticated
      navigate('/login');
      return;
    }

    setMessage(null);
    setError(null);

    try {
      // TODO: Replace with POST /api/borrows
      const response = await borrowBook(bookId);
      if (response.success) {
        setMessage(`Successfully borrowed "${response.record.book.title}"! Due on ${response.record.dueDate}.`);
        // Update local copy count to reflect action in UI
        setBooks(prev => prev.map(b => b.id === bookId ? { ...b, availableCopies: b.availableCopies - 1 } : b));
        
        setTimeout(() => setMessage(null), 5000);
      } else {
        setError("Failed to borrow book.");
        setTimeout(() => setError(null), 4000);
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Search & Feedback Section */}
        <div className="mb-8">
          <div className="relative max-w-xl mx-auto md:mx-0">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search books by title, author or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2b4bf2] focus:border-[#2b4bf2] text-sm shadow-xs"
            />
          </div>
        </div>

        {/* Title */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Browse Books</h1>
        </div>

        {/* Feedback Messages */}
        {message && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-green-600 shrink-0" />
            <span>{message}</span>
          </div>
        )}

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm flex items-center space-x-2">
            <ShieldAlert className="w-5 h-5 text-red-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Category Filter Pills */}
        <div className="mb-8 overflow-x-auto flex pb-3 space-x-3 scrollbar-hide">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all shrink-0 select-none ${
                  active
                    ? 'bg-[#2b4bf2] border-[#2b4bf2] text-white shadow-xs'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {cat.name !== 'All' && <Icon className="w-4 h-4" />}
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Book Grid */}
        {books.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onBorrow={handleBorrow}
              />
            ))}
          </div>
        ) : (
          <div className="flex justify-center items-center gap-4 mt-8">
  <button
    onClick={() => setPage((prev) => prev - 1)}
    disabled={page === 1}
    className="px-4 py-2 bg-slate-200 rounded-lg disabled:opacity-50"
  >
    Previous
  </button>

  <span className="font-semibold">
    Page {page} of {totalPages}
  </span>

  <button
    onClick={() => setPage((prev) => prev + 1)}
    disabled={page === totalPages}
    className="px-4 py-2 bg-slate-200 rounded-lg disabled:opacity-50"
  >
    Next
  </button>
</div>
        )}


      </div>
    </div>
  );
}
