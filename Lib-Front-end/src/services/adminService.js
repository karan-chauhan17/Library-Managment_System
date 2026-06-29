// adminService.js - Placeholder for Admin Management API



// Mock recent borrows specifically matching the Admin Dashboard screenshot
const MOCK_RECENT_BORROWS = [
  {
    id: "rec_1",
    user: { name: "John Doe", email: "john.doe@example.com" },
    book: { title: "Atomic Habits" },
    borrowDate: "18 June 2024",
    dueDate: "25 June 2024",
    status: "Issued"
  },
  {
    id: "rec_2",
    user: { name: "Jane Smith", email: "jane.smith@example.com" },
    book: { title: "Deep Work" },
    borrowDate: "17 June 2024",
    dueDate: "24 June 2024",
    status: "Issued"
  },
  {
    id: "rec_3",
    user: { name: "Mike Johnson", email: "mike.j@example.com" },
    book: { title: "The Alchemist" },
    borrowDate: "16 June 2024",
    dueDate: "23 June 2024",
    status: "Returned"
  },
  {
    id: "rec_4",
    user: { name: "Sarah Brown", email: "sarah.b@example.com" },
    book: { title: "Sapiens" },
    borrowDate: "15 June 2024",
    dueDate: "22 June 2024",
    status: "Issued"
  },
  {
    id: "rec_5",
    user: { name: "David Wilson", email: "david.w@example.com" },
    book: { title: "The 5 AM Club" },
    borrowDate: "14 June 2024",
    dueDate: "21 June 2024",
    status: "Issued"
  }
];

// Mock user list matching admin pages
const MOCK_USERS = [
  { id: "usr_1", name: "John Doe", email: "john.doe@example.com", role: "student", status: "Active", borrowCount: 2, joinDate: "10 Jan 2024" },
  { id: "usr_2", name: "Jane Smith", email: "jane.smith@example.com", role: "student", status: "Active", borrowCount: 1, joinDate: "15 Feb 2024" },
  { id: "usr_3", name: "Mike Johnson", email: "mike.j@example.com", role: "student", status: "Active", borrowCount: 0, joinDate: "02 Mar 2024" },
  { id: "usr_4", name: "Sarah Brown", email: "sarah.b@example.com", role: "student", status: "Active", borrowCount: 1, joinDate: "20 Mar 2024" },
  { id: "usr_5", name: "David Wilson", email: "david.w@example.com", role: "student", status: "Active", borrowCount: 1, joinDate: "12 Apr 2024" }
];

export const getAdminStats = async () => {
  // TODO: Replace with GET /api/admin/stats
  console.log("Calling placeholder getAdminStats API");
  return {
    success: true,
    stats: {
      totalBooks: { value: "1,500", trend: "+12 this month" },
      totalUsers: { value: "230", trend: "+8 this month" },
      booksBorrowed: { value: "320", trend: "+15 this month" },
      availableBooks: { value: "1,180", trend: "+10 this month" }
    },
    recentBorrows: MOCK_RECENT_BORROWS,
    popularCategories: [
      { name: "Fiction", value: 35, color: "#2b4bf2" },
      { name: "Self Help", value: 25, color: "#4f46e5" },
      { name: "Programming", value: 20, color: "#10b981" },
      { name: "Science", value: 10, color: "#f59e0b" },
      { name: "Others", value: 10, color: "#94a3b8" }
    ]
  };
};

export const getAllBooksAdmin = async () => {
  // TODO: Replace with GET /api/admin/books
  console.log("Calling placeholder getAllBooksAdmin API");
  return {
    success: true,
    books: MOCK_BOOKS
  };
};

export const addBookAdmin = async (bookData) => {
  // TODO: Replace with POST /api/admin/books
  console.log("Calling placeholder addBookAdmin API with:", bookData);
  return {
    success: true,
    message: "Book added successfully"
  };
};

export const editBookAdmin = async (id, bookData) => {
  // TODO: Replace with PUT /api/admin/books/:id
  console.log("Calling placeholder editBookAdmin API for ID:", id, "with:", bookData);
  return {
    success: true,
    message: "Book updated successfully"
  };
};

export const deleteBookAdmin = async (id) => {
  // TODO: Replace with DELETE /api/admin/books/:id
  console.log("Calling placeholder deleteBookAdmin API for ID:", id);
  return {
    success: true,
    message: "Book deleted successfully"
  };
};

export const getAllUsersAdmin = async () => {
  // TODO: Replace with GET /api/admin/users
  console.log("Calling placeholder getAllUsersAdmin API");
  return {
    success: true,
    users: MOCK_USERS
  };
};

export const getAllBorrowsAdmin = async () => {
  // TODO: Replace with GET /api/admin/borrows
  console.log("Calling placeholder getAllBorrowsAdmin API");
  // Let's transform mock borrows or recent borrows to provide a full listing
  return {
    success: true,
    borrows: MOCK_RECENT_BORROWS.map((b, idx) => ({
      id: b.id,
      user: b.user,
      book: b.book,
      borrowDate: b.borrowDate,
      dueDate: b.dueDate,
      status: b.status,
      returnDate: b.status === "Returned" ? "19 June 2024" : null
    }))
  };
};
