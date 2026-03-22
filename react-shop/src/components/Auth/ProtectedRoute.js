// src/components/Auth/ProtectedRoute.js
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import userService from '../../services/userService'; // Để kiểm tra trạng thái đăng nhập và role

const ProtectedRoute = ({ redirectPath = '/admin/login', adminOnly = true }) => {
  const isAuthenticated = userService.isAuthenticated(); // Kiểm tra xem người dùng đã đăng nhập chưa
  const isAdmin = userService.isAdmin(); // Kiểm tra xem người dùng có phải là admin không

  if (!isAuthenticated) {
    alert('Bạn cần đăng nhập để truy cập trang này.'); // Thông báo cho người dùng
    return <Navigate to={redirectPath} replace />;
  }

  if (adminOnly && !isAdmin) {
    // Nếu yêu cầu chỉ admin và người dùng không phải admin
    alert('Bạn không có quyền truy cập trang quản trị.'); // Thông báo cho người dùng
    userService.logout(); // Đăng xuất người dùng không có quyền
    return <Navigate to={redirectPath} replace />;
  }

  // Nếu đã đăng nhập và có quyền (hoặc không yêu cầu adminOnly), hiển thị nội dung
  return <Outlet />;
};

export default ProtectedRoute;