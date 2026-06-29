// BookCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function BookCard({ book, onBorrow }) {
  const { id, title, author, availableCopies, coverImage } = book;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-200 h-full">
      
      {/* Cover Image Container */}
      <Link to={`/book/${id}`} className="block mb-4 overflow-hidden rounded-lg bg-slate-50 border border-slate-100 group flex items-center justify-center h-64">
        <img
          src={coverImage}
          alt={title}
          className="h-full w-full object-contain p-2 transition-transform duration-200 group-hover:scale-[1.02]"
          loading="lazy"
        />
      </Link>

      {/* Book details */}
      <div className="flex-1 flex flex-col">
        <Link 
          to={`/book/${id}`} 
          className="text-slate-900 font-semibold text-base tracking-tight hover:text-[#2b4bf2] transition-colors line-clamp-1"
        >
          {title}
        </Link>
        <span className="text-slate-500 text-sm mt-1 block line-clamp-1">{author}</span>
        <span className="text-slate-500 text-xs mt-1 block">
          Available: <span className="font-semibold">{availableCopies}</span>
        </span>
      </div>

      {/* Borrow button at bottom */}
      <div className="mt-4 shrink-0">
        <button
          onClick={(e) => {
            e.preventDefault();
            onBorrow(id);
          }}
          disabled={availableCopies <= 0}
          className={`w-full py-2 px-4 rounded-lg font-medium text-sm transition-colors text-center block ${
            availableCopies > 0
              ? 'bg-[#2b4bf2] hover:bg-blue-700 text-white cursor-pointer'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
          }`}
        >
          {availableCopies > 0 ? 'Borrow' : 'Out of Stock'}
        </button>
      </div>

    </div>
  );
}
