// BookDetailsPage.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Heart, ArrowLeft, ShieldCheck, ShieldAlert } from 'lucide-react';
import { getBookById } from '../services/bookService';
import { borrowBook } from '../services/borrowService';
import { useAuth } from '../context/AuthContext';

export default function BookDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      setLoading(true);
      // TODO: Replace with GET /api/books/:id
      const response = await getBookById(id);
      if (response.success) {
        setBook(response.book);
      }
      setLoading(false);
    };
    fetchBook();
  }, [id]);

  const handleBorrow = async () => {
    console.log(book);
    if (!user) {
      navigate('/login');
      return;
    }
    
    setMessage(null);
    setError(null);

    try {
      // TODO: Replace with POST /api/borrows
      const response = await borrowBook(book.id);
      if (response.success) {
        setMessage(`Successfully borrowed "${book.title}"! It has been added to your borrowed books checklist.`);
        // Update local available copy count
        setBook(prev => ({ ...prev, availableCopies: prev.availableCopies - 1 }));
        setTimeout(() => setMessage(null), 5000);
      } else {
        setError('Failed to borrow book.');
        setTimeout(() => setError(null), 4000);
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center">
        <div className="text-slate-500">Loading book details...</div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-[#f8fafc] py-12">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-800">Book Not Found</h2>
          <button onClick={() => navigate('/books')} className="mt-4 text-[#2b4bf2] font-semibold hover:underline flex items-center justify-center mx-auto">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Browse
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f8fafc] min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center text-slate-600 hover:text-[#2b4bf2] text-sm font-semibold transition-colors focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </button>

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

        {/* Book Container (matches screenshot 2 layout) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-8">
          
          {/* Top section: Split layout Cover & Meta */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Cover Image */}
            <div className="md:col-span-4 flex justify-center">
              <div className="w-full max-w-[220px] aspect-[3/4] bg-slate-50 border border-slate-100 rounded-2xl shadow-md p-3 flex items-center justify-center">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="max-h-full max-w-full object-contain rounded-lg"
                />
              </div>
            </div>

            {/* Right Column: Metadata */}
            <div className="md:col-span-8 space-y-5">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{book.title}</h1>
                <p className="text-lg text-slate-500 mt-1">{book.author}</p>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-800">{book.rating}</span>
                <span className="text-sm text-slate-400">({book.reviews} reviews)</span>
              </div>

              {/* Metadata Table */}
              <div className="border-t border-slate-100 pt-4">
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b border-slate-50">
                      <td className="py-2.5 text-slate-500 font-medium w-1/3">Category</td>
                      <td className="py-2.5 text-slate-800 font-semibold">{book.category}</td>
                    </tr>
                    <tr className="border-b border-slate-50">
                      <td className="py-2.5 text-slate-500 font-medium">Published</td>
                      <td className="py-2.5 text-slate-800 font-semibold">{book.published}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-slate-500 font-medium">Available Copies</td>
                      <td className="py-2.5 text-slate-800 font-semibold">{book.availableCopies}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

            </div>

          </div>

          <hr className="border-slate-100" />

          {/* Description Section */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-slate-900">Description</h3>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
              {book.description}
            </p>
          </div>

          {/* Stacked Actions in Bottom Left (underneath cover aligned) */}
          <div className="pt-4 max-w-xs flex flex-col space-y-3">
            <button
              onClick={handleBorrow}
              disabled={book.availableCopies <= 0}
              className={`w-full py-3.5 px-6 rounded-xl font-semibold text-sm transition-colors text-center ${
                book.availableCopies > 0
                  ? 'bg-[#2b4bf2] hover:bg-blue-700 text-white cursor-pointer'
                  : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
              }`}
            >
              {book.availableCopies > 0 ? 'Borrow Book' : 'Out of Stock'}
            </button>
            <button
              className="w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-xl border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 font-semibold text-sm transition-colors"
            >
              <Heart className="w-4 h-4 text-slate-500" />
              <span>Add to Wishlist</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
