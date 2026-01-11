import { create } from "zustand";
import { loginUser, registerUser, updateUser } from "../services/authApi";

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("user")) || null,
  loading: false,
  error: null,

  // LOGIN
  login: async (username, password) => {
    set({ loading: true, error: null });
    try {
      const user = await loginUser(username, password);
      localStorage.setItem("user", JSON.stringify(user));
      set({ user, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  // REGISTER
  register: async (userData) => {
    set({ loading: true, error: null });
    try {
      const user = await registerUser(userData);
      localStorage.setItem("user", JSON.stringify(user));
      set({ user, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  // UPDATE PROFILE
  updateProfile: async (id, data) => {
    set({ loading: true, error: null });
    try {
      const updatedUser = await updateUser(id, data);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      set({ user: updatedUser, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  // LOGOUT
  logout: () => {
    localStorage.removeItem("user");
    set({ user: null });
  },
}));

export default useAuthStore;
