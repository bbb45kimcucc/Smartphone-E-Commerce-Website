// src/pages/OrderSuccessPage.js
import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';

function OrderSuccessPage() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const orderId = queryParams.get('orderId');

  useEffect(() => {
    // Có thể fetch chi tiết đơn hàng ở đây để hiển thị thông tin đầy đủ hơn
    // Hoặc gửi một yêu cầu xác nhận cuối cùng đến backend nếu cần
  }, [orderId]);

  return (
    <div className="container text-center py-5">
      <div className="card p-5 shadow-sm">
        <h2 className="text-success mb-3">🎉 Đặt hàng và Thanh toán thành công!</h2>
        <p className="lead">Mã đơn hàng của bạn là: <strong>#{orderId}</strong></p>
        <p>Cảm ơn bạn đã mua sắm tại cửa hàng của chúng tôi.</p>
        <div className="mt-4">
          <Link to={`/orders/${orderId}`} className="btn btn-primary me-3">Xem chi tiết đơn hàng</Link>
          <Link to="/" className="btn btn-outline-secondary">Tiếp tục mua sắm</Link>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccessPage;