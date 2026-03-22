import React, { useState } from "react";
import {
  FaUser,
  FaLock,
  FaCheckCircle,
  FaExclamationCircle,
  FaSpinner,
} from "react-icons/fa";
import UserService from "../../../services/shop/userService";
import { useAuth } from "../../../components/Auth/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await UserService.login(
        formData.username,
        formData.password
      );

      if (response && response.token) {
        login({
          id: response.id,
          username: response.username,
          role: response.role,
          token: response.token,
        });

        setMessage("Đăng nhập thành công!");
        setIsError(false);

        setTimeout(() => navigate("/"), 1000);
      } else {
        setMessage("Không nhận được token từ máy chủ!");
        setIsError(true);
      }
    } catch (error) {
      setMessage("Sai tên đăng nhập hoặc mật khẩu.");
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-background">
      <div className="login-card">
        <h2 className="login-title">Đăng nhập tài khoản để tiếp tục nhee ✨</h2>

        <form onSubmit={handleLogin} className="login-form">
          {/* USERNAME */}
          <div className="input-box">
            <FaUser className="input-icon" />
            <input
              type="text"
              name="username"
              placeholder="Tên đăng nhập"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="input-box">
            <FaLock className="input-icon" />
            <input
              type="password"
              name="password"
              placeholder="Mật khẩu"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button className="login-btn" type="submit" disabled={loading}>
            {loading ? <FaSpinner className="spinner" /> : "Đăng nhập"}
          </button>
        </form>

        {/* MESSAGE */}
        {message && (
          <div className={`alert ${isError ? "error" : "success"}`}>
            {isError ? <FaExclamationCircle /> : <FaCheckCircle />}
            <span>{message}</span>
          </div>
        )}

        <p className="login-register">
          Chưa có tài khoản?{" "}
          <span onClick={() => navigate("/register")}>Đăng ký ngay</span>
        </p>
      </div>

      {/* CSS ĐÃ CẬP NHẬT */}
      <style>{`
        .login-background {
          /* --- Biến CSS để dễ dàng thay đổi giao diện --- */
          --primary-color: #007bff;
          --primary-hover: #0056b3;
          --text-primary: #333;
          --text-secondary: #666;
          --bg-light: #f8f9fa;
          --border-color: #ddd;
          --input-bg: #fff;
          --card-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
          --success-bg: #d4edda;
          --success-text: #155724;
          --error-bg: #f8d7da;
          --error-text: #721c24;
        
          /* --- Styles --- */
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background-color: var(--bg-light); /* Nền xám nhạt */
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }

        .login-card {
          width: 100%;
          max-width: 420px;
          padding: 40px; /* Tăng padding 1 chút */
          background: #fff;
          border-radius: 18px;
          box-shadow: var(--card-shadow); /* Bóng đổ nhẹ nhàng hơn */
          animation: fadeIn 0.6s ease;
          text-align: center;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .login-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 8px;
        }

        .login-subtitle {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 28px;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .input-box {
          position: relative;
          width: 100%;
        }

        .input-box input {
          width: 100%;
          padding: 12px 15px 12px 40px;
          border: 1px solid var(--border-color);
          border-radius: 10px;
          font-size: 1rem;
          transition: 0.2s;
          background: var(--input-bg);
        }

        .input-box input:focus {
          border-color: var(--primary-color); /* Focus màu xanh */
          box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25); /* Focus màu xanh */
          background: #fff;
        }

        .input-icon {
          position: absolute;
          top: 50%;
          left: 12px;
          transform: translateY(-50%);
          color: var(--text-secondary);
          font-size: 1.1rem;
        }

        .login-btn {
          width: 100%;
          padding: 12px;
          border: none;
          color: white;
          font-size: 1.1rem;
          font-weight: bold;
          border-radius: 10px;
          cursor: pointer;
          transition: 0.2s;
          background-color: var(--primary-color); /* Thêm màu nền cho nút */
        }

        .login-btn:hover:not(:disabled) {
          background-color: var(--primary-hover); /* Thêm hiệu ứng hover */
        }

        .login-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .spinner {
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .alert {
          margin-top: 15px;
          padding: 10px 14px;
          border-radius: 10px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.95rem;
          animation: fadeIn 0.3s ease;
        }
        .alert.success {
          background: var(--success-bg);
          color: var(--success-text);
        }
        .alert.error {
          background: var(--error-bg);
          color: var(--error-text);
        }

        .login-register {
          margin-top: 20px;
          font-size: 0.95rem;
          color: var(--text-secondary);
        }
        .login-register span {
          color: var(--primary-color); /* Thêm màu cho link */
          font-weight: bold;
          cursor: pointer;
        }
        .login-register span:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
};

export default Login;