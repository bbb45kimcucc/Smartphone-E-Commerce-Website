import React, { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Khởi tạo user là null

  // Dùng useEffect để đọc localStorage khi component AuthProvider mount
  useEffect(() => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (storedUser) {
        // Đặt user vào state nếu có trong localStorage
        setUser(storedUser);
      }
    } catch (error) {
      console.error("Lỗi khi đọc user từ localStorage:", error);
      localStorage.removeItem("user"); // Xóa nếu dữ liệu bị hỏng
    }
  }, []); // [] đảm bảo effect chỉ chạy một lần khi component mount

  const login = (userData) => {
    // Khi đăng nhập, cập nhật state user và localStorage
    // Đảm bảo userData CÓ thuộc tính 'id' và 'token'
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    // Khi đăng xuất, xóa user khỏi state và localStorage
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook tiện lợi để dùng context
export const useAuth = () => useContext(AuthContext);