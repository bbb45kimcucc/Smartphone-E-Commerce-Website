import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Dùng để chuyển trang
import UserService from "../../../services/shop/userService";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "USER",
    phone: "",
    address: "",
  });
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Cập nhật input
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Kiểm tra số điện thoại chỉ 10 số
    if (name === "phone") {
      const regex = /^[0-9]{0,10}$/;
      if (!regex.test(value)) return;
    }

    setFormData({ ...formData, [name]: value });
  };

  // Xử lý đăng ký
  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsSuccess(false);
    setLoading(true);

    try {
      const response = await UserService.register(
        formData.username,
        formData.password,
        formData.role,
        formData.phone,
        formData.address
      );

      const msg = response?.data?.message || "Không có phản hồi từ server.";
      setMessage(msg);
      const success = msg.includes("✅");
      setIsSuccess(success);

      if (success) {
        setFormData({ username: "", password: "", role: "USER", phone: "", address: "" });

        // Chuyển hướng sang login sau 1.5 giây
        setTimeout(() => {
          navigate("/login");
        }, 1500);
      }
    } catch (error) {
      const resMessage = error.response?.data?.message || "❌ Lỗi kết nối server.";
      setMessage(resMessage);
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>🛍️ Đăng ký tài khoản</h2>
        <form onSubmit={handleRegister} style={styles.form}>
          <label style={styles.label}>Tên đăng nhập</label>
          <input
            type="text"
            name="username"
            placeholder="Nhập tên đăng nhập"
            value={formData.username}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <label style={styles.label}>Mật khẩu</label>
          <input
            type="password"
            name="password"
            placeholder="Nhập mật khẩu"
            value={formData.password}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <label style={styles.label}>Số điện thoại</label>
          <input
            type="text"
            name="phone"
            placeholder="Nhập số điện thoại (10 số)"
            value={formData.phone}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <label style={styles.label}>Địa chỉ</label>
          <input
            type="text"
            name="address"
            placeholder="Nhập địa chỉ"
            value={formData.address}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? "Đang xử lý..." : "Đăng ký"}
          </button>
        </form>

        {message && (
          <div
            style={{
              ...styles.message,
              ...(isSuccess ? styles.success : styles.error),
            }}
          >
            {message}
          </div>
        )}

        <p style={styles.footer}>
          Bạn đã có tài khoản? <a href="/login">Đăng nhập ngay</a>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: {
    fontFamily: "Segoe UI, sans-serif",
    backgroundColor: "#f0f2f5",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
  },
  container: {
    width: "400px",
    padding: "30px",
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 25px rgba(0,0,0,0.15)",
  },
  title: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#333",
    fontSize: "1.8em",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: "5px",
    fontWeight: 500,
    color: "#555",
    fontSize: "0.95em",
  },
  input: {
    padding: "10px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "1em",
    outline: "none",
    transition: "0.3s",
  },
  button: {
    padding: "12px",
    backgroundColor: "#007bff",
    color: "white",
    fontSize: "1em",
    fontWeight: 600,
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s",
  },
  message: {
    padding: "10px",
    marginTop: "15px",
    borderRadius: "6px",
    textAlign: "center",
    fontWeight: 500,
    fontSize: "0.95em",
  },
  success: {
    backgroundColor: "#d4edda",
    color: "#155724",
    border: "1px solid #c3e6cb",
  },
  error: {
    backgroundColor: "#f8d7da",
    color: "#721c24",
    border: "1px solid #f5c6cb",
  },
  footer: {
    marginTop: "20px",
    textAlign: "center",
    fontSize: "0.9em",
  },
};

export default Register;
