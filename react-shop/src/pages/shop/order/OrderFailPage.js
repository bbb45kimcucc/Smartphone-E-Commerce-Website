// src/pages/OrderFailPage.js
import React from 'react';
import { useLocation, Link } from 'react-router-dom';

function OrderFailPage() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const message = queryParams.get('message') || 'Có lỗi xảy ra trong quá trình thanh toán.';

  return (
    <div className="container text-center py-5">
      <div className="card p-5 shadow-sm">
        <h2 className="text-danger mb-3">❌ Thanh toán thất bại!</h2>
        <p className="lead">{message}</p>
        <p>Vui lòng thử lại hoặc chọn phương thức thanh toán khác.</p>
        <div className="mt-4">
          <Link to="/checkout" className="btn btn-primary me-3">Thử lại thanh toán</Link>
          <Link to="/" className="btn btn-outline-secondary">Tiếp tục mua sắm</Link>
        </div>
      </div>
    </div>
  );
}

export default OrderFailPage;