import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../../components/Auth/AuthContext";

export default function OrderPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [filterStatus, setFilterStatus] = useState("ALL");

  useEffect(() => {
    if (!user?.token) return;

    axios
      .get("http://localhost:8080/api/orders/my", {
        headers: { Authorization: "Bearer " + user.token }
      })
      .then((res) => {
        setOrders(res.data);
      })
      .catch((err) => console.error("Fetch orders error:", err));
  }, [user]);

  const cancelOrder = async (orderId) => {
    if (!window.confirm("Bạn có chắc muốn hủy đơn hàng này?")) return;

    try {
      await axios.put(
        `http://localhost:8080/api/orders/${orderId}/cancel`,
        {},
        { headers: { Authorization: "Bearer " + user.token } }
      );

      alert("Đã hủy đơn hàng!");

      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId ? { ...o, status: "CANCELLED" } : o
        )
      );
    } catch (err) {
      console.error(err);
      alert("Không thể hủy đơn!");
    }
  };

  const normalize = (s) => (s || "").trim().toUpperCase();

  // 🔥 LỌC THEO TRẠNG THÁI
  const filteredOrders = orders.filter((o) => {
    const st = normalize(o.status);

    if (filterStatus === "ALL") return true;
    return st === filterStatus;
  });

  return (
    <div className="container py-4">

      {/* CSS */}
      <style>
        {`
          .order-item {
            position: relative;
            border-radius: 8px;
            transition: 0.2s;
            border: 1px solid #ddd;
          }
          .order-item:hover {
            background: #f8f9fa;
          }
          .cancel-btn {
            opacity: 0;
            transition: opacity 0.2s;
          }
          .order-item:hover .cancel-btn {
            opacity: 1;
          }
        `}
      </style>

      <h2 className="mb-4">Đơn hàng của tôi</h2>

      {/* 🔥 TAB LỌC TRẠNG THÁI NHƯ SHOPEE */}
      <div className="mb-3 d-flex gap-2 flex-wrap">
        <button
          className={`btn ${filterStatus === "ALL" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setFilterStatus("ALL")}
        >
          Tất cả
        </button>

        <button
          className={`btn ${filterStatus === "PENDING" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setFilterStatus("PENDING")}
        >
          Chờ xác nhận
        </button>

        <button
          className={`btn ${filterStatus === "SHIPPED" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setFilterStatus("SHIPPED")}
        >
          Đang giao
        </button>

        <button
          className={`btn ${filterStatus === "COMPLETED" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setFilterStatus("COMPLETED")}
        >
          Đã giao
        </button>

        <button
          className={`btn ${filterStatus === "CANCELLED" ? "btn-danger" : "btn-outline-danger"}`}
          onClick={() => setFilterStatus("CANCELLED")}
        >
          Đã hủy
        </button>
      </div>

      {filteredOrders.length === 0 ? (
        <p>Không có đơn hàng nào.</p>
      ) : (
        <div>
          {filteredOrders.map((order) => {
            const status = normalize(order.status);

            return (
              <div className="order-item p-3 mb-3 shadow-sm" key={order.id}>
                <div className="d-flex justify-content-between align-items-start">
                  <h5 className="fw-bold">Đơn hàng #{order.id}</h5>

                  {/* NÚT HỦY – CHỈ HIỆN KHI ĐƠN PENDING */}
                  {status === "PENDING" && (
                    <button
                      className="btn btn-danger cancel-btn"
                      onClick={() => cancelOrder(order.id)}
                    >
                      Hủy đơn hàng
                    </button>
                  )}
                </div>

                <p>
                  <strong>Tổng tiền:</strong>{" "}
                  {(order.totalAmount || 0).toLocaleString()}₫
                </p>

                <p>
                  <strong>Trạng thái:</strong>{" "}
                  <span className="badge bg-info text-dark">{status}</span>
                </p>

                <p><strong>Khách hàng:</strong> {order.customerName}</p>
                <p><strong>SĐT:</strong> {order.customerPhone}</p>
                <p><strong>Địa chỉ:</strong> {order.shippingAddress}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
