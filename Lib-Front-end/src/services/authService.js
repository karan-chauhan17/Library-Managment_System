// authService.js - Placeholder for Authentication API

export const loginUser = async (email, password) => {
  // TODO: Replace with POST /api/auth/login
  console.log("Calling placeholder loginUser API with:", { email });
  return {
    success: true,
    user: {
      id: "usr_1",
      name: "John Doe",
      email: email,
      role: "student", // "student" or "admin"
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256"
    },
    token: "placeholder-jwt-token"
  };
};

export const registerUser = async (name, email, password) => {
  // TODO: Replace with POST /api/auth/register
  console.log("Calling placeholder registerUser API with:", { name, email });
  return {
    success: true,
    message: "Registration successful"
  };
};

export const getCurrentUser = async () => {
  // TODO: Replace with GET /api/auth/me
  console.log("Calling placeholder getCurrentUser API");
  return {
    id: "usr_1",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "student",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256"
  };
};

export const updateProfile = async (name, email) => {
  // TODO: Replace with PUT /api/auth/profile
  console.log("Calling placeholder updateProfile API with:", { name, email });
  return {
    success: true,
    user: {
      id: "usr_1",
      name,
      email,
      role: "student",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256"
    }
  };
};

export const changePassword = async (currentPassword, newPassword) => {
  // TODO: Replace with POST /api/auth/change-password
  console.log("Calling placeholder changePassword API");
  return {
    success: true,
    message: "Password changed successfully"
  };
};

export const logout = async () => {
  // TODO: Clear token and local cache
  console.log("Calling placeholder logout API");
  return {
    success: true
  };
};
