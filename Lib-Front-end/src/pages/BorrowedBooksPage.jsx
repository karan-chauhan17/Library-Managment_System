import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, ShieldAlert, BookOpen } from "lucide-react";
import { getUserBorrows, returnBook } from "../services/borrowService";

export default function BorrowedBooksPage() {

  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBorrows();
  }, []);

  const fetchBorrows = async () => {
    try {

      setLoading(true);

      const response = await getUserBorrows();
     

      if (response.success) {

        const formattedBorrows = response.borrows.map((item) => ({
          id: item._id,
          status: item.status,
          borrowDate: new Date(item.issuedate).toLocaleDateString(),
          dueDate: "-",

          book: {
            id: item.book._id,
            title: item.book.tittle,
            author: item.book.author,
            coverImage: item.book.image,
          },
        }));

        setBorrows(formattedBorrows);

      }

    } catch (err) {

      console.log(err);
      setError("Failed to load borrowed books.");

    } finally {

      setLoading(false);

    }
  };

  const handleReturn = async (borrowId, title) => {

    try {

      const response = await returnBook(borrowId);

      if (response.success) {

        setMessage(`${title} returned successfully.`);

        fetchBorrows();

      }

    } catch (err) {

      setError("Unable to return book.");

    }

  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

    return (
    <div className="bg-[#f8fafc] min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <h1 className="text-3xl font-bold text-slate-900 mb-8">
          My Borrowed Books
        </h1>

        {message && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" />
            <span>{message}</span>
          </div>
        )}

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-2">
            <ShieldAlert className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}

        {borrows.length > 0 ? (

          <div className="bg-white rounded-xl border overflow-hidden">

            <table className="w-full">

              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="text-left px-6 py-4">Book</th>
                  <th className="text-left px-6 py-4">Borrow Date</th>
                  <th className="text-left px-6 py-4">Status</th>
                  <th className="text-left px-6 py-4">Action</th>
                </tr>
              </thead>

              <tbody>

                {borrows.map((item) => (

                  <tr
                    key={item.id}
                    className="border-b hover:bg-slate-50"
                  >

                    <td className="px-6 py-4">

                      <div className="flex items-center gap-4">

                        <img
                          src={item.book.coverImage}
                          alt={item.book.title}
                          className="w-14 h-20 object-cover rounded"
                        />

                        <div>

                          <Link
                            to={`/book/${item.book.id}`}
                            className="font-semibold hover:text-blue-600"
                          >
                            {item.book.title}
                          </Link>

                          <p className="text-sm text-slate-500">
                            {item.book.author}
                          </p>

                        </div>

                      </div>

                    </td>

                    <td className="px-6 py-4">
                      {item.borrowDate}
                    </td>

                    <td className="px-6 py-4">

                      {item.status === "issued" ? (

                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                          Issued
                        </span>

                      ) : (

                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                          Returned
                        </span>

                      )}

                    </td>

                    <td className="px-6 py-4">

                      {item.status === "issued" ? (

                        <button
                          onClick={() =>
                            handleReturn(
                              item.id,
                              item.book.title
                            )
                          }
                          className="bg-[#2b4bf2] text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                        >
                          Return
                        </button>

                      ) : (

                        <span className="text-slate-400">
                          Completed
                        </span>

                      )}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        ) : (

          <div className="bg-white rounded-xl border p-12 text-center">

            <BookOpen className="w-12 h-12 mx-auto text-slate-300 mb-4" />

            <h3 className="text-lg font-semibold mb-2">
              No Borrowed Books
            </h3>

            <p className="text-slate-500 mb-4">
              You haven't borrowed any books yet.
            </p>

            <Link
              to="/books"
              className="bg-[#2b4bf2] text-white px-4 py-2 rounded-lg"
            >
              Browse Books
            </Link>

          </div>

        )}

      </div>
    </div>
  );
}