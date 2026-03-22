import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import userService from '../../../services/userService';
import '../../admin/User/UserList.css'; // 💅 Import CSS thuần

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await userService.getAll();
      setUsers(res.data || []);
      setError(null);
    } catch (err) {
      console.error('Error loading users:', err);
      setError(
        err.response?.data?.message ||
          err.message ||
          'Không thể tải danh sách người dùng. Vui lòng thử lại.'
      );
    } finally {
      setLoading(false);
    }
  };
  const handleDelete = async (id) => {
  if (!window.confirm("Xóa user này?")) return;

  try {
    await userService.deleteUser(id);
    alert("Xóa thành công!");
    loadUsers(); // gọi lại API danh sách
  } catch (err) {
    alert("Không thể xóa user!");
  }
};

  return (
    <div className="userlist-container">
      <div className="userlist-box">
        <div className="userlist-header">
          <h1>👥 Quản lý người dùng</h1>
          <Link to="/admin/users/add" className="add-btn">
            + Thêm người dùng
          </Link>
        </div>

        {error && <div className="error-box">⚠️ {error}</div>}

        {loading ? (
          <div className="loading-box">
            <div className="spinner"></div>
            <p>Đang tải dữ liệu...</p>
          </div>
        ) : users.length === 0 ? (
          <p className="no-user-text">
            Chưa có người dùng nào. Thêm mới để bắt đầu!
          </p>
        ) : (
          <div className="table-wrapper">
            <table className="user-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Role</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>{u.id}</td>
                    <td>{u.username}</td>
                    <td>
                      <span
                        className={
                          u.role?.toLowerCase() === 'admin'
                            ? 'role-badge admin'
                            : 'role-badge user'
                        }
                      >
                        {u.role?.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <button
                        onClick={() => navigate(`/users/edit/${u.id}`)}
                        className="edit-btn"
                      >
                        Sửa
                      </button>
                      <button
                        onClick={() => handleDelete(u.id)}
                        className="delete-btn"
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
