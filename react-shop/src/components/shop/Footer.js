import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const footerStyle = {
    backgroundColor: '#333',
    color: '#fff',
    padding: '40px 20px 20px 20px',
    marginTop: '30px',
  };

  const contentStyle = {
    display: 'flex',
    justifyContent: 'space-around',
    maxWidth: '1200px',
    margin: '0 auto 20px auto',
  };

  const sectionStyle = {
    width: '20%',
  };

  const linkStyle = {
    display: 'block',
    color: '#ccc',
    textDecoration: 'none',
    marginBottom: '8px',
  };

  return (
    <footer style={footerStyle}>
      <div style={contentStyle}>
        
        {/* Cột 1: Giới thiệu */}
        <div style={sectionStyle}>
          <h4 style={{ color: '#ff914d' }}>Về Chúng tôi</h4>
          <p style={{ fontSize: '0.9em', color: '#ccc' }}>
            Cung cấp những sản phẩm thời trang chất lượng và cập nhật nhất.
          </p>
        </div>

        {/* Cột 2: Danh mục */}
        <div style={sectionStyle}>
          <h4 style={{ color: '#ff914d' }}>Danh mục</h4>
          <Link to="/shop" style={linkStyle}>Áo</Link>
          <Link to="/shop" style={linkStyle}>Quần</Link>
          <Link to="/shop" style={linkStyle}>Giày dép</Link>
        </div>

        {/* Cột 3: Hỗ trợ */}
        <div style={sectionStyle}>
          <h4 style={{ color: '#ff914d' }}>Hỗ trợ</h4>
          <Link to="/contact" style={linkStyle}>Liên hệ</Link>
          <Link to="/policy" style={linkStyle}>Chính sách bảo mật</Link>
          <Link to="/faq" style={linkStyle}>Hỏi đáp (FAQ)</Link>
        </div>

        {/* Cột 4: Liên hệ */}
        <div style={sectionStyle}>
          <h4 style={{ color: '#ff914d' }}>Thông tin</h4>
          <p style={{ color: '#ccc', margin: 0 }}>Email: contact@shop.com</p>
          <p style={{ color: '#ccc', margin: 0 }}>Điện thoại: 0123.456.789</p>
        </div>
      </div>

      <div style={{ textAlign: 'center', borderTop: '1px solid #555', paddingTop: '10px' }}>
        <p style={{ margin: 0, fontSize: '0.9em', color: '#aaa' }}>
          &copy; {new Date().getFullYear()} Shop Tui. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;