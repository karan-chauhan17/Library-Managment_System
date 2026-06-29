import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Restore user from token on refresh
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUser(decoded);
      } catch (err) {
        localStorage.removeItem("token");
      }
    }
  }, []);

  // REGISTER
  const signup = async (name, email, password) => {
    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:3000/api/registerUser",
        { name, email, password }
      );

      return res.data.newuser;
    } catch (error) {
      throw error.response?.data?.message || "Signup failed";
    } finally {
      setLoading(false);
    }
  };

  // LOGIN (TOKEN ONLY)
  const login = async (email, password) => {
    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:3000/api/signin",
        { email, password }
      );

      const token = res.data.token;

      if (!token) {
        throw new Error("Token not received from server");
      }

      localStorage.setItem("token", token);

      const decodedUser = jwtDecode(token);
      setUser(decodedUser);

      return decodedUser;

    } catch (error) {
      throw error.response?.data?.message || "Login failed";
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  // UPDATE PROFILE (token based)
  const updateUserInfo = async (updatedData) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.put(
        "http://localhost:3000/api/updateProfile",
        updatedData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(res.data.user);

      return res.data.user;

    } catch (error) {
      throw error.response?.data?.message || "Profile update failed";
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signup,
        login,
        logout,
        updateUserInfo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);