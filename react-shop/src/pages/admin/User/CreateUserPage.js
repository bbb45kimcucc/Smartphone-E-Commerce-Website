import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import userService from '../../../services/userService';
import '../User/UserList.css'; // 🧩 Import CSS ngoài

const CreateUserPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'user',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await userService.createUser(formData);
      alert('Thêm người dùng thành công!');
      navigate('/admin/users');
    } catch (err) {
      console.error('Lỗi khi thêm người dùng:', err);
      setError('Không thể thêm người dùng. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-user-container">
      <h1 className="add-user-title">Thêm người dùng mới</h1>

      <form onSubmit={handleSubmit} className="add-user-form">
        <div className="form-group">
          <label htmlFor="username">Tên đăng nhập:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

      
        <div className="form-group">
          <label htmlFor="password">Mật khẩu:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="role">Vai trò:</label>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {error && <p className="error-text">{error}</p>}

        <div className="button-group">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Đang thêm...' : 'Thêm người dùng'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin/users')}
            className="btn btn-secondary"
          >
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateUserPage;
