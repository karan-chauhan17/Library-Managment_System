// AdminBooksPage.jsx
import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, X, ShieldCheck, ShieldAlert } from 'lucide-react';
import { getAllBooksAdmin, addBookAdmin, editBookAdmin, deleteBookAdmin } from '../services/adminService';

export default function AdminBooksPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  
  // Form State
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('Fiction');
  const [published, setPublished] = useState('');
  const [availableCopies, setAvailableCopies] = useState(1);
  const [coverImage, setCoverImage] = useState('');
  const [description, setDescription] = useState('');

  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    setLoading(true);
    // TODO: Replace with GET /api/admin/books
    const response = await getAllBooksAdmin();
    if (response.success) {
      setBooks(response.books);
    }
    setLoading(false);
  };

  const resetForm = () => {
    setTitle('');
    setAuthor('');
    setCategory('Fiction');
    setPublished('');
    setAvailableCopies(1);
    setCoverImage('');
    setDescription('');
    setEditingBook(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setShowModal(true);
  };

  const handleOpenEdit = (book) => {
    setEditingBook(book);
    setTitle(book.title);
    setAuthor(book.author);
    setCategory(book.category);
    setPublished(book.published);
    setAvailableCopies(book.availableCopies);
    setCoverImage(book.coverImage);
    setDescription(book.description);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    const bookData = {
      title,
      author,
      category,
      published,
      availableCopies: parseInt(availableCopies),
      coverImage: coverImage || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=256&h=384',
      description
    };

    try {
      if (editingBook) {
        // TODO: Replace with PUT /api/admin/books/:id
        const response = await editBookAdmin(editingBook.id, bookData);
        if (response.success) {
          setMessage(`Successfully updated book "${title}"!`);
          setBooks(prev => prev.map(b => b.id === editingBook.id ? { ...b, ...bookData } : b));
          setShowModal(false);
          resetForm();
          setTimeout(() => setMessage(null), 5000);
        } else {
          setError('Failed to update book.');
        }
      } else {
        // TODO: Replace with POST /api/admin/books
        const response = await addBookAdmin(bookData);
        if (response.success) {
          setMessage(`Successfully added book "${title}"!`);
          // Append mock ID for UI listing
          setBooks(prev => [...prev, { ...bookData, id: 'book_' + Date.now() }]);
          setShowModal(false);
          resetForm();
          setTimeout(() => setMessage(null), 5000);
        } else {
          setError('Failed to add book.');
        }
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;
    
    setMessage(null);
    setError(null);

    try {
      // TODO: Replace with DELETE /api/admin/books/:id
      const response = await deleteBookAdmin(id);
      if (response.success) {
        setMessage(`Successfully deleted "${name}"!`);
        setBooks(prev => prev.filter(b => b.id !== id));
        setTimeout(() => setMessage(null), 5000);
      } else {
        setError('Failed to delete book.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Manage Books</h1>
          <p className="text-slate-500 text-sm">Add, edit, or remove catalog books</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center space-x-2 bg-[#2b4bf2] hover:bg-blue-700 text-white font-semibold px-4 py-2.5 rounded-xl shadow-xs transition-colors text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Book</span>
        </button>
      </div>

      {/* Alerts */}
      {message && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-green-600 shrink-0" />
          <span>{message}</span>
        </div>
      )}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm flex items-center space-x-2">
          <ShieldAlert className="w-5 h-5 text-red-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Books Table */}
      {loading ? (
        <div className="text-slate-500 text-center py-12 bg-white border border-slate-200 rounded-2xl">Loading books database...</div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 text-sm text-slate-700">
              <thead>
                <tr className="bg-slate-50 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th scope="col" className="px-6 py-4">Book Info</th>
                  <th scope="col" className="px-6 py-4">Category</th>
                  <th scope="col" className="px-6 py-4">Published</th>
                  <th scope="col" className="px-6 py-4">Available Copies</th>
                  <th scope="col" className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {books.map((book) => (
                  <tr key={book.id} className="hover:bg-slate-50/50 transition-colors">
                    {/* Cover + title */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-4">
                        <div className="h-14 w-10 bg-slate-50 border border-slate-200 rounded p-1 flex items-center justify-center shrink-0">
                          <img
                            src={book.coverImage}
                            alt={book.title}
                            className="max-h-full max-w-full object-contain rounded"
                          />
                        </div>
                        <div>
                          <span className="font-semibold text-slate-800 block truncate max-w-[200px]">{book.title}</span>
                          <span className="text-xs text-slate-400 block">{book.author}</span>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                        {book.category}
                      </span>
                    </td>

                    {/* Published */}
                    <td className="px-6 py-4 whitespace-nowrap text-slate-500 font-medium">
                      {book.published}
                    </td>

                    {/* Copies */}
                    <td className="px-6 py-4 whitespace-nowrap text-slate-500 font-medium">
                      {book.availableCopies}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => handleOpenEdit(book)}
                          className="text-[#2b4bf2] hover:text-blue-800 p-1 rounded-lg hover:bg-blue-50 transition-colors"
                          title="Edit Book"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(book.id, book.title)}
                          className="text-red-600 hover:text-red-800 p-1 rounded-lg hover:bg-red-50 transition-colors"
                          title="Delete Book"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xl w-full max-w-lg overflow-hidden my-8">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
              <h3 className="text-lg font-bold text-slate-900">
                {editingBook ? 'Edit Book Details' : 'Add New Book'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[calc(100vh-12rem)] overflow-y-auto">
              
              <div>
                <label className="block text-sm font-semibold text-slate-700">Book Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Atomic Habits"
                  className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2b4bf2] focus:border-[#2b4bf2] text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700">Author Name</label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. James Clear"
                  className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2b4bf2] focus:border-[#2b4bf2] text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2b4bf2] focus:border-[#2b4bf2] text-sm"
                  >
                    <option value="Fiction">Fiction</option>
                    <option value="Programming">Programming</option>
                    <option value="Self Help">Self Help</option>
                    <option value="Science">Science</option>
                    <option value="History">History</option>
                    <option value="Business">Business</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Published Year</label>
                  <input
                    type="text"
                    required
                    value={published}
                    onChange={(e) => setPublished(e.target.value)}
                    placeholder="e.g. 2018"
                    className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2b4bf2] focus:border-[#2b4bf2] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Available Copies</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={availableCopies}
                    onChange={(e) => setAvailableCopies(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2b4bf2] focus:border-[#2b4bf2] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Cover Image URL</label>
                  <input
                    type="text"
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    placeholder="Leave blank for default placeholder"
                    className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2b4bf2] focus:border-[#2b4bf2] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700">Description</label>
                <textarea
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Summarize the book synopsis..."
                  className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2b4bf2] focus:border-[#2b4bf2] text-sm"
                />
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-slate-300 rounded-xl text-slate-700 hover:bg-slate-50 text-sm font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2b4bf2] hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-xs transition-colors"
                >
                  {editingBook ? 'Update Book' : 'Add Book'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
