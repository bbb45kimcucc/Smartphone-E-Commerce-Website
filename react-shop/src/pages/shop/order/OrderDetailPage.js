// src/pages/OrderDetailPage.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../../../components/Auth/AuthContext";
import axios from "axios";

function OrderDetailPage() {
  const { id } = useParams(); // id = 13
  const { user } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!user || !user.token) return;

      try {
        const res = await axios.get(`http://localhost:8080/api/orders/${id}`, {
          headers: { Authorization: "Bearer " + user.token }
        });
        setOrder(res.data);
      } catch (err) {
        console.error("Lỗi khi lấy chi tiết đơn hàng:", err);
        alert("Không thể lấy thông tin đơn hàng.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, user]);

  if (loading) return <p>Đang tải đơn hàng...</p>;
  if (!order) return <p>Không tìm thấy đơn hàng.</p>;

  return (
    <div className="container py-4">
      <h2>Chi tiết đơn hàng #{order.id ?? ""}</h2>

      <div className="card p-3 mb-4">
        <h4>Thông tin khách hàng</h4>
        <p><strong>Họ tên:</strong> {order.customerName ?? ""}</p>
        <p><strong>Số điện thoại:</strong> {order.customerPhone ?? ""}</p>
        <p><strong>Địa chỉ:</strong> {order.shippingAddress ?? ""}</p>
        <p><strong>Phương thức thanh toán:</strong> {order.paymentMethod ?? ""}</p>
        <p><strong>Tổng tiền:</strong> {(order.totalAmount ?? 0).toLocaleString()} ₫</p>
        <p><strong>Trạng thái:</strong> {order.status ?? ""}</p>
      </div>

      <div className="card p-3">
        <h4>Sản phẩm</h4>
        {(order.items ?? []).map(item => (
          <div key={item.variantId ?? Math.random()} className="d-flex align-items-center border-bottom py-2">
            <img
              src={item.image ?? "/placeholder.png"}
              alt={item.name ?? ""}
              width="70"
              className="me-3 rounded"
            />
            <div>
              <p className="m-0 fw-bold">{item.name ?? ""}</p>
              <small>{(item.price ?? 0).toLocaleString()} ₫</small>
            </div>
            <div className="ms-auto fw-bold">x{item.quantity ?? 1}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderDetailPage;
