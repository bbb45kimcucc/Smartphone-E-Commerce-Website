import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaHome, FaBox, FaTags, FaBuilding, FaClipboardList, FaUsers, FaSignOutAlt } from 'react-icons/fa';
import MobileLogo from '../../assets/images/1.png'; // Logo hình tròn của bạn

function Navbar({ onLogout }) {
  
  const [hoveredLink, setHoveredLink] = useState(null); 

  // --- Style definitions (Đã tinh chỉnh) ---
  
  const logoContainerStyle = {
    display: "flex", // Sử dụng flexbox để đặt logo và chữ cạnh nhau
    alignItems: "center", // Căn giữa theo chiều dọc
    justifyContent: "center", // Căn giữa theo chiều ngang
    padding: "0 20px 30px 20px", 
    gap: "10px", // Khoảng cách giữa logo và chữ
  };
  
  const imageLogoStyle = {
    width: '40px', // Kích thước nhỏ hơn cho logo hình tròn
    height: '40px', // Đảm bảo chiều cao bằng chiều rộng
    borderRadius: '50%', // *** BIẾN HÌNH ẢNH THÀNH HÌNH TRÒN ***
    objectFit: 'cover', // Đảm bảo ảnh không bị méo khi bo tròn
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)', // Thêm bóng đổ nhẹ cho logo
  };

  const textLogoStyle = {
    color: "#ca5c5cff", // Màu nhấn cho chữ "React-Shop"
    fontSize: "22px", // Kích thước chữ
    fontWeight: "700", // Đậm
    letterSpacing: "0.5px",
    whiteSpace: "nowrap", // Đảm bảo chữ không bị xuống dòng
  };

  const sidebarStyle = {
    display: "flex",
    flexDirection: "column",
    position: "fixed",
    top: 0,
    left: 0,
    height: "100vh",
    width: "260px",
    background: "linear-gradient(to bottom, #2c3e50, #34495e)",
    color: "#ecf0f1",
    padding: "20px 0",
    boxShadow: "4px 0 10px rgba(0,0,0,0.2)",
    zIndex: 1000,
  };
  
  const navLinksContainerStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    padding: "0 15px",
    flexGrow: 1,
  };

  const linkBaseStyle = {
    display: "flex",
    alignItems: "center",
    color: "#ecf0f1",
    textDecoration: "none",
    fontWeight: "500",
    padding: "12px 15px",
    borderRadius: "8px",
    transition: "all 0.3s ease",
    fontSize: "16px",
    gap: "15px",
  };

  const linkHoverStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    transform: "translateX(5px)",
  };

  const activeLinkStyle = {
    backgroundColor: "#e74c3c",
    color: "white",
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
    fontWeight: "700",
  };

  const logoutContainerStyle = {
    padding: "0 15px",
    marginTop: "20px",
  };

  const logoutButtonStyle = {
    backgroundColor: "#e73c3cff",
    color: "white",
    border: "none",
    padding: "12px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "background-color 0.3s ease",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    fontSize: "16px",
  };
  
  const logoutButtonHoverStyle = {
    backgroundColor: "#dc3535ff",
  };
  
  const getLinkStyle = (path, isActive) => {
    return {
      ...linkBaseStyle,
      ...(isActive ? activeLinkStyle : {}),
      ...(hoveredLink === path ? linkHoverStyle : {}),
    };
  };

  const navItems = [
    { to: "/admin", icon: FaHome, label: "Home", end: true },
    { to: "products", icon: FaBox, label: "Products" },
    { to: "categories", icon: FaTags, label: "Categories" },
    { to: "brands", icon: FaBuilding, label: "Brand" },
    { to: "orders", icon: FaClipboardList, label: "Orders" },
    { to: "users", icon: FaUsers, label: "Users" },
  ];

  return (
    <nav style={sidebarStyle}>
      {/* Logo và Tên thương hiệu */}
      <div style={logoContainerStyle}> 
        <img src={MobileLogo} alt="React Shop Logo" style={imageLogoStyle} />
        <span style={textLogoStyle}>React-Shop</span>
      </div>

      {/* Container cho các Nav Links */}
      <div style={navLinksContainerStyle}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              style={({ isActive }) => getLinkStyle(item.to, isActive)}
              onMouseEnter={() => setHoveredLink(item.to)}
              onMouseLeave={() => setHoveredLink(null)}
            >
              <Icon /> {item.label}
            </NavLink>
          );
        })}
      </div>

      {/* Container cho Nút Đăng xuất */}
      <div style={logoutContainerStyle}>
        <button
          onClick={onLogout}
          style={logoutButtonStyle}
          onMouseEnter={(e) => Object.assign(e.target.style, logoutButtonHoverStyle)}
          onMouseLeave={(e) => Object.assign(e.target.style, logoutButtonStyle)}
        >
          <FaSignOutAlt /> Đăng xuất
        </button>
      </div>
    </nav>
  );
}

export default Navbar;