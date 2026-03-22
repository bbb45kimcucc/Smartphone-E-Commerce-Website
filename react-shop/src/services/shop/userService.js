import axios from "axios";
import authHeader from "../authHeader";

const API_URL = "http://localhost:8080/api/auth";

const register = (username, password, role) => {
  return axios.post(`${API_URL}/register`, { username, password, role });
};

const login = async (username, password) => {
  console.log("📨 Gửi request login:", { username, password });

  const res = await axios.post(`${API_URL}/login`, { username, password });

  console.log("🟢 Response login:", res.data);

  if (res.data.token) {
    localStorage.setItem("user", JSON.stringify(res.data));
    console.log("💾 Lưu user vào localStorage:", res.data);
  } else {
    console.log("❗ Không tìm thấy token trong response!");
  }

  return res.data;
};


const getProfile = () => {
  return axios.get(`${API_URL}/profile`, {
    headers: authHeader(),
  });
};

const logout = () => {
  localStorage.removeItem("user");
};

const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

export default {
  register,
  login,
  logout,
  getCurrentUser,
  getProfile,
};
