// src/pages/Auth/LoginPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import userService from '../../services/userService';
import '../../pages/Auth/LoginPage.css';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const data = await userService.login(username, password);
    console.log('Login response:', data);

    const role =
      data.role ||
      data.user?.role ||
      data.userRole ||
      'user';

    // ⭐ LƯU DÚNG USER OBJECT CHO userService ⭐
    localStorage.setItem(
      "user",
      JSON.stringify({
        token: data.token,
        role: role.toUpperCase(),
        username: data.username,
      })
    );

    alert("Đăng nhập thành công!");

    navigate('/admin');

  } catch (error) {
    console.error('Login failed:', error);
    alert('Đăng nhập thất bại.');
  }
};


  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Đăng nhập Admin</h2>
        <form onSubmit={handleLogin}>

          <div className="form-group">
            <label htmlFor="username">Tên đăng nhập</label>
            <input
              type="text"
              id="username"
              placeholder="Nhập tên đăng nhập"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Mật khẩu</label>
            <input
              type="password"
              id="password"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Đăng nhập
          </button>

        </form>
      </div>
    </div>
  );
};

export default LoginPage;
