import React, { useState, useEffect } from 'react';

function UserForm({ initialData = null, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'USER',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        username: initialData.username || '',
        password: '',
        role: initialData.role || 'USER',
      });
    } else {
      setFormData({
        username: '',
        password: '',
        role: 'USER',
      });
    }
  }, [initialData]);

  // --- Xử lý thay đổi input ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  // --- Kiểm tra hợp lệ ---
  const validate = () => {
    const newErrors = {};
    if (!formData.username) newErrors.username = 'Tên đăng nhập không được để trống';
    if (!initialData && !formData.password)
      newErrors.password = 'Mật khẩu không được để trống khi thêm mới';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // --- Gửi form ---
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  // --- CSS inline style ---
  const formStyle = {
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    maxWidth: '500px',
    margin: '20px auto',
    backgroundColor: '#f9f9f9',
  };

  const inputGroupStyle = { marginBottom: '15px' };
  const labelStyle = {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold',
  };
  const inputStyle = {
    width: '100%',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: '1em',
  };
  const buttonGroupStyle = {
    display: 'flex',
    gap: '10px',
    marginTop: '20px',
  };
  const submitButtonStyle = {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1em',
  };
  const cancelButtonStyle = {
    backgroundColor: '#6c757d',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1em',
  };
  const errorStyle = {
    color: 'red',
    fontSize: '0.9em',
    marginTop: '5px',
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h3>{initialData ? 'Sửa người dùng' : 'Thêm người dùng mới'}</h3>

      {/* Username */}
      <div style={inputGroupStyle}>
        <label htmlFor="username" style={labelStyle}>Tên đăng nhập:</label>
        <input
          type="text"
          id="username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          style={inputStyle}
        />
        {errors.username && <p style={errorStyle}>{errors.username}</p>}
      </div>

      {/* Password */}
      <div style={inputGroupStyle}>
        <label htmlFor="password" style={labelStyle}>Mật khẩu:</label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          style={inputStyle}
          placeholder={initialData ? 'Để trống nếu không muốn đổi mật khẩu' : ''}
        />
        {errors.password && <p style={errorStyle}>{errors.password}</p>}
      </div>

      {/* Role */}
      <div style={inputGroupStyle}>
        <label htmlFor="role" style={labelStyle}>Vai trò:</label>
        <select
          id="role"
          name="role"
          value={formData.role}
          onChange={handleChange}
          style={inputStyle}
        >
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>
      </div>

      {/* Buttons */}
      <div style={buttonGroupStyle}>
        <button type="submit" style={submitButtonStyle}>
          {initialData ? 'Cập nhật' : 'Thêm'}
        </button>
        <button type="button" onClick={onCancel} style={cancelButtonStyle}>
          Hủy
        </button>
      </div>
    </form>
  );
}

export default UserForm;
