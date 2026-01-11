import axios from "axios";

const API_URL = "http://localhost:3001/users";

// REGISTER
export const registerUser = async (userData) => {
  const res = await axios.post(API_URL, userData);
  return res.data;
};

// LOGIN
export const loginUser = async (username, password) => {
  const res = await axios.get(API_URL, {
    params: { username },
  });

  if (res.data.length === 0) {
    throw new Error("Username atau password salah");
  }

  const user = res.data[0];

  if (user.password !== password) {
    throw new Error("Username atau password salah");
  }

  return user;
};

export const getUserById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

// UPDATE PROFILE
export const updateUser = async (id, updatedData) => {
  const res = await axios.put(`${API_URL}/${id}`, updatedData);
  return res.data;
};
