// borrowService.js

import axios from "axios";

const API_URL = "http://localhost:3000/api";

// Borrow Book
export const borrowBook = async (bookId) => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.post(
      `${API_URL}/borrow/${bookId}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return res.data;
  } catch (error) {
  console.log("BORROW ERROR:", error.response?.data);
  throw error;
}
};

// Get User Borrowed Books
export const getUserBorrows = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `${API_URL}/myBorrowedBooks`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return res.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      "Failed to fetch borrowed books"
    );
  }
};


export const returnBook = async (borrowId) => {
  try {

    const token = localStorage.getItem("token");

    const res = await axios.post(
      `${API_URL}/returnBook/${borrowId}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return res.data;

  } catch (error) {

    throw (
      error.response?.data?.message ||
      "Failed to return book"
    );

  }
};