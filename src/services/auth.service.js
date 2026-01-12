import { api } from "./apiClient";

export const checkUser = async (id) => {
  return await api.get("/api/auth/user-type/" + id);
};

export const updatePassword = async (password, phone) => {
  const res = await api.post("/api/auth/update-password", { password, phone });

  return res.data;
};

export const loginUser = async (phone, password) => {
  const res = await api.post("/api/auth/login", {
    phone,
    password,
  });

  return res.data;
};

// In your auth.service.js
export const getUser = () => {
  const userStr = localStorage.getItem("user"); // or however you store it
  if (!userStr) return null;

  try {
    const user = JSON.parse(userStr);
    return user;
  } catch {
    return null;
  }
};
