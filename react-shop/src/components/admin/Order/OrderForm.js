// src/components/admin/Order/OrderForm.js (Dùng cho trang OrderDetailPage)
import React, { useState, useEffect } from 'react';

// Các trạng thái đơn hàng có thể có
const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

function OrderForm({ initialData = null, onSubmit, onCancel }) {
  const [status, setStatus] = useState(initialData?.status || 'Pending');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
        setStatus(initialData.status);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Gửi chỉ trạng thái mới lên server
    onSubmit({ status }); 
  };
  
  // *Sử dụng các style inline tương tự CategoryForm*
  const formStyle = { padding: '20px', border: '1px solid #ddd', borderRadius: '8px', maxWidth: '700px', margin: '20px auto', backgroundColor: '#f9f9f9' };
  const inputGroupStyle = { marginBottom: '15px' };
  const labelStyle = { display: 'block', marginBottom: '5px', fontWeight: 'bold' };
  const inputStyle = { width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '1em' };
  const buttonGroupStyle = { display: 'flex', gap: '10px', marginTop: '20px' };
  const submitButtonStyle = { backgroundColor: '#28a745', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1em' };
  const cancelButtonStyle = { backgroundColor: '#6c757d', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1em' };
  const errorStyle = { color: 'red', fontSize: '0.9em', marginTop: '5px' };


  if (!initialData) return <div style={formStyle}>Không tìm thấy thông tin đơn hàng.</div>;

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h3 style={{ borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>Chi tiết Đơn hàng #{initialData.id}</h3>

      {/* Thông tin khách hàng và giao hàng */}
      <div style={{ display: 'flex', gap: '30px', marginBottom: '20px' }}>
        <div style={{ flex: 1 }}>
          <h4 style={{ marginBottom: '10px' }}>Thông tin Khách hàng</h4>
          <p><strong>Tên:</strong> {initialData.customerName}</p>
          <p><strong>Email:</strong> {initialData.customerEmail}</p>
        </div>
        <div style={{ flex: 1 }}>
          <h4 style={{ marginBottom: '10px' }}>Địa chỉ Giao hàng</h4>
          <p>{initialData.shippingAddress}</p>
          <p><strong>SĐT:</strong> {initialData.customerPhone}</p>
        </div>
      </div>
      
      {/* Cập nhật Trạng thái */}
      <div style={inputGroupStyle}>
        <label htmlFor="status" style={labelStyle}>Cập nhật Trạng thái Đơn hàng:</label>
        <select
          id="status"
          name="status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={inputStyle}
        >
          {ORDER_STATUSES.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Danh sách Sản phẩm (Chỉ hiển thị, không sửa) */}
      <h4 style={{ margin: '20px 0 10px' }}>Sản phẩm Đã đặt</h4>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
          <thead>
            <tr style={{ backgroundColor: '#eee' }}>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Tên SP</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>SL</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Giá</th>
            </tr>
          </thead>
          <tbody>
            {initialData.items && initialData.items.map((item, index) => (
              <tr key={index}>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{item.productName}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{item.quantity}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{(item.price * item.quantity).toLocaleString()} VNĐ</td>
              </tr>
            ))}
          </tbody>
      </table>
      
      <p style={{textAlign: 'right', fontSize: '1.2em', fontWeight: 'bold'}}>Tổng tiền: {initialData.total?.toLocaleString() || 0} VNĐ</p>

      <div style={buttonGroupStyle}>
        <button type="submit" style={submitButtonStyle}>
          Lưu Trạng thái
        </button>
        <button type="button" onClick={onCancel} style={cancelButtonStyle}>
          Quay lại
        </button>
      </div>
    </form>
  );
}

export default OrderForm;