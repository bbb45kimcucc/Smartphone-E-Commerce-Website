// src/pages/Admin/Order/OrderListPage.js
import React, { useEffect, useState, useCallback } from 'react'; // Thêm useCallback
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { orderService } from '../../../services/orderService';
import OrderForm from '../../../components/admin/Order/OrderForm';
import { useAuth } from '../../../components/Auth/AuthContext'; // <--- Thêm import này

function OrderListPage() {
  const { user } = useAuth(); // <--- Lấy thông tin user để dùng token
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  // Chế độ xem chi tiết/sửa trạng thái
  const isViewing = location.pathname.startsWith('/admin/orders/') && id;

  // --- Hàm fetch dữ liệu ---
  const fetchOrders = useCallback(async () => {
    if (!user || !user.token) { // Kiểm tra user và token
      setError('Bạn cần đăng nhập để xem đơn hàng.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const token = user.token; // Lấy token từ AuthContext
      const fetchedOrders = await orderService.getAll(token); // Gọi service với token
      
      let filtered = fetchedOrders;
      if (filterStatus !== 'all') {
        filtered = fetchedOrders.filter(order => order.status === filterStatus);
      }
      setOrders(filtered);
    } catch (err) {
      console.error("Lỗi khi fetch đơn hàng:", err);
      setError('Không thể tải danh sách đơn hàng. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  }, [user, filterStatus]); // Thêm user và filterStatus vào dependencies

  const fetchOrderById = useCallback(async (orderId) => {
    if (!user || !user.token) { // Kiểm tra user và token
      setError('Bạn cần đăng nhập để xem chi tiết đơn hàng.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const token = user.token; // Lấy token từ AuthContext
      const order = await orderService.getById(orderId, token); // Gọi service với token
      setCurrentOrder(order);
    } catch (err) {
      console.error(`Lỗi khi fetch chi tiết đơn hàng ${orderId}:`, err);
      setError('Không thể tải chi tiết đơn hàng. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  }, [user]); // Thêm user vào dependencies

  // Logic cập nhật trạng thái đơn hàng
  const handleSubmitOrderUpdate = async (updateData) => {
    if (!user || !user.token) {
        alert('Bạn cần đăng nhập để cập nhật đơn hàng.');
        return;
    }
    try {
        await orderService.update(id, updateData, user.token); // Thêm token vào đây
        alert('Cập nhật trạng thái đơn hàng thành công!');
        navigate('/admin/orders');
        fetchOrders(); // Fetch lại danh sách sau khi cập nhật
    } catch (err) {
        setError('Lỗi khi cập nhật trạng thái đơn hàng.');
        console.error("Lỗi cập nhật đơn hàng:", err);
    }
  };

  useEffect(() => {
    if (user && user.token) { // Chỉ fetch khi user và token có sẵn
        fetchOrders();
    }
  }, [fetchOrders, user]); // Thêm user vào dependencies

  useEffect(() => {
    if (isViewing && id) {
      if (user && user.token) { // Chỉ fetch khi user và token có sẵn
        fetchOrderById(id);
      }
    } else {
      setCurrentOrder(null);
    }
  }, [isViewing, id, fetchOrderById, user]); // Thêm user vào dependencies

  // --- Render UI: Form Xem/Sửa Trạng thái ---
  if (isViewing) {
    if (loading) return <div style={{ padding: '20px' }}>Đang tải chi tiết đơn hàng...</div>;
    if (error) return <p style={{ color: 'red', padding: '20px' }}>Lỗi: {error}</p>;
    if (!currentOrder) return <p style={{ padding: '20px' }}>Không tìm thấy đơn hàng.</p>;

    return (
      <div style={{ padding: '20px' }}>
        <OrderForm
          initialData={currentOrder}
          onSubmit={handleSubmitOrderUpdate}
          onCancel={() => navigate('/admin/orders')}
        />
      </div>
    );
  }

  // --- Render UI: Danh sách ---
  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ marginBottom: '20px', fontSize: '2em' }}>Quản lý Đơn hàng</h2>

      <div style={{ marginBottom: '10px' }}>
          <label style={{ marginRight: '5px' }}>Lọc trạng thái:</label>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="all">Tất cả</option>
              <option value="PENDING">Chờ xử lý</option>
              <option value="PROCESSING">Đang xử lý</option>
              <option value="SHIPPED">Đã gửi hàng</option>
              <option value="DELIVERED">Đã giao hàng</option>
              <option value="CANCELLED">Đã hủy</option>
          </select>
      </div>

      {loading && <p>Đang tải đơn hàng...</p>}
      {error && <p style={{ color: 'red' }}>Lỗi: {error}</p>}

      {!loading && !error && (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Mã ĐH</th>
              <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Người đặt</th>
              <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Ngày đặt</th>
              <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Tổng tiền</th>
              <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Trạng thái</th>
              <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
                <tr>
                    <td colSpan="6" style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
                        Không có đơn hàng nào.
                    </td>
                </tr>
            ) : (
                orders.map((order) => (
                <tr key={order.id}>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{order.id}</td>
                    {/* Giả định order.user.username có sẵn, hoặc order.customerName */}
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                        {order.user ? order.user.username : 'N/A'}
                    </td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                        {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                        {/* Bạn cần tính tổng tiền cho mỗi đơn hàng hoặc backend trả về */}
                        {/* Ví dụ: order.totalAmount hoặc phải tính từ order.items */}
                        {order.items ? order.items.reduce((sum, item) => sum + item.quantity * item.price, 0).toLocaleString('vi-VN') + ' ₫' : 'N/A'}
                    </td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{order.status}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    <button
                        onClick={() => navigate(`/admin/orders/${order.id}`)}
                        style={{
                            backgroundColor: '#007bff',
                            color: 'white',
                            padding: '8px 12px',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        Xem Chi tiết
                    </button>
                    </td>
                </tr>
                ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default OrderListPage;