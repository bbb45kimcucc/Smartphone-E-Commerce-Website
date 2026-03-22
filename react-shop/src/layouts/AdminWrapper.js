import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Navbar from '../components/shared/Navbar';

function AdminWrapper() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    alert("Bạn đã đăng xuất thành công!");
    navigate('/admin/login');
  };

  // --- Style cho toàn bộ Layout Admin ---
  const adminLayoutContainerStyle = {
    display: 'flex',
    minHeight: '100vh', // Đảm bảo container chính chiếm toàn bộ chiều cao màn hình
    backgroundColor: '#f5f7fa', // Nền màu xám nhạt cho toàn bộ khu vực nội dung
  };

  // --- Style cho nội dung chính (phần bên phải sidebar) ---
  const contentContainerStyle = {
    marginLeft: '260px', // PHẢI BẰNG ĐỘ RỘNG CỦA SIDEBAR
    flexGrow: 1, // Chiếm hết không gian còn lại
    padding: '30px', // Tăng padding tổng thể
    boxSizing: 'border-box',
    // Thêm responsive cơ bản
    '@media (max-width: 768px)': {
      marginLeft: '0', // Sidebar sẽ ẩn đi hoặc thay đổi vị trí trên mobile
      padding: '15px',
    }
  };

  return (
    <div style={adminLayoutContainerStyle}>

      <Navbar onLogout={handleLogout} />

      {/* Container chứa nội dung chính (Outlet) */}
      <div className="admin-content-container" style={contentContainerStyle}>
        <Outlet />
      </div>
    </div>
  );
}

export default AdminWrapper;