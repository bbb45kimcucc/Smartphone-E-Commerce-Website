import axios from "axios";

const API_URL = "http://localhost:8080/api/auth";

// Đăng ký
const register = (data) => {
  return axios.post(`${API_URL}/register`, data);
};

// Đăng nhập → nhận token + role + username
const login = (username, password) => {
  return axios.post(
    `${API_URL}/login`,
    { username, password },
    {
      headers: { "Content-Type": "application/json" },
    }
  ).then((res) => res.data);
};
// Lấy danh sách user (API admin)
const getAll = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return axios.get("http://localhost:8080/api/auth/users", {
    headers: {
      Authorization: `Bearer ${user?.token}`,
    },
  });
};

// Xóa user theo ID
const deleteUser = (id) => {
  const user = JSON.parse(localStorage.getItem("user"));

  return axios.delete(`http://localhost:8080/api/auth/users/${id}`, {
    headers: {
      Authorization: `Bearer ${user?.token}`,
    },
  });
};

// Đăng xuất
const logout = () => {
  localStorage.removeItem("user");
};

// Lấy user đang login
const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

// Lấy profile (cần JWT)
const getProfile = () => {
  const user = getCurrentUser();
  if (!user || !user.token) return Promise.reject("Not logged in");

  return axios.get(`${API_URL}/profile`, {
    headers: {
      Authorization: `Bearer ${user.token}`,
    },
  });
};

// Kiểm tra đăng nhập
const isAuthenticated = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user && user.token ? true : false;
};

// Kiểm tra admin
const isAdmin = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user && user.role === "ADMIN";
};

export default {
  register,
  login,
  logout,
  getCurrentUser,
  getProfile,
  isAuthenticated,
  isAdmin,
  getAll,
  deleteUser,
};
