import axios from "axios";

const API_URL = "http://localhost:3000";


export const getBooks = async ({
  search = "",
  page = 1
} = {}) => {
  try {
    const res = await axios.get(
      `http://localhost:3000/api/getbook?search=${search}&page=${page}&limit=3`
    );

    const books = res.data.docs.map((book) => ({
      id: book._id,
      title: book.tittle,
      author: book.author,
      category: book.category,
      availableCopies: book.availabelCopies,
      totalCopies: book.quantity,
      coverImage: book.image,
    }));

    return {
      success: true,
      books,
      totalPages: res.data.totalPages,
      currentPage: res.data.page,
    };
  } catch (error) {
    console.log(error);

    return {
      success: false,
      books: [],
      totalPages: 1,
    };
  }
};

export const getBookById = async (id) => {
  try {
    const res = await axios.get(
      `http://localhost:3000/api/getsinglebook/${id}`
    );

    const book = {
      id: res.data.book._id,
      title: res.data.book.tittle,
      author: res.data.book.author,
      category: res.data.book.category,
      availableCopies: res.data.book.availabelCopies,
      totalCopies: res.data.book.quantity,
      coverImage: res.data.book.image,
    };

    return {
      success: true,
      book,
    };
  } catch (error) {
    console.log(error);

    return {
      success: false,
      book: null,
    };
  }
};










export const getFeaturedBooks = async () => {
  try {
    const res = await axios.get(
      "http://localhost:3000/api/getbook"
    );

    const books = res.data.docs.map((book) => ({
      id: book._id,
      title: book.tittle,
      author: book.author,
      category: book.category,
      availableCopies: book.availabelCopies,
      totalCopies: book.quantity,
      coverImage: book.image,
    }));

    return {
      success: true,
      books: books.slice(0, 6),
    };
  } catch (error) {
    console.log(error);

    return {
      success: false,
      books: [],
    };
  }
};