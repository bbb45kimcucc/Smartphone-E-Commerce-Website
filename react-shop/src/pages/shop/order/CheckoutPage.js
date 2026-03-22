// src/pages/CheckoutPage.js
import React, { useEffect, useState } from "react";
import { useAuth } from "../../../components/Auth/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../../contexts/CartContext";

function CheckoutPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { cartItems, getTotalAmount, clearCart } = useCart(); 
  const [paymentMethod, setPaymentMethod] = useState("COD"); 
  const [shippingAddress, setShippingAddress] = useState(""); 
  const [customerName, setCustomerName] = useState(""); 
  const [customerPhone, setCustomerPhone] = useState("");

  useEffect(() => {
    if (user) {
      setCustomerName(user.username || ""); 
    }
  }, [user]);

  const handleOrder = async () => {
    if (!user || !user.id || !user.token) {
      alert("⚠ Bạn phải đăng nhập để đặt hàng!");
      navigate("/login");
      return;
    }

    if (!customerName || !shippingAddress || !customerPhone) {
        alert("Vui lòng nhập đầy đủ thông tin khách hàng và địa chỉ giao hàng.");
        return;
    }

    if (cartItems.length === 0) {
        alert("Giỏ hàng của bạn đang trống!");
        return;
    }

    const itemsWithMissingId = cartItems.filter(item => !item.id);
    if (itemsWithMissingId.length > 0) {
      console.error("Sản phẩm thiếu ID:", itemsWithMissingId);
      alert("❌ Một số sản phẩm trong giỏ hàng không có ID hợp lệ.");
      return;
    }

    const orderData = {
      userId: user.id,
      customerName,
      shippingAddress,
      customerPhone,
      items: cartItems.map(item => ({
        variantId: item.id,
        quantity: item.qty,
        price: item.price
      })),
      paymentMethod,
      totalAmount: getTotalAmount()
    };

    console.log("Dữ liệu đơn hàng gửi đi:", orderData);

    try {
      // Tạo đơn hàng
      const orderRes = await axios.post(
        "http://localhost:8080/api/orders/create",
        orderData,
        {
          headers: {
            Authorization: "Bearer " + user.token
          }
        }
      );

      const orderId = orderRes.data.orderId;

      if (paymentMethod === "VNPAY") {
        // Thanh toán online
        const paymentReqData = {
            orderId: orderId,
            amount: getTotalAmount(),
            orderInfo: `Thanh toan don hang #${orderId}`
        };

        const paymentRes = await axios.post(
            "http://localhost:8080/api/payments/create-vnpay-url",
            paymentReqData,
            {
                headers: { Authorization: "Bearer " + user.token }
            }
        );

        const paymentUrl = paymentRes.data.paymentUrl;
        window.location.href = paymentUrl;
      } else if (paymentMethod === "COD") {
        // Thanh toán COD
        alert("🎉 Đặt hàng thành công (COD)!");
        clearCart();
        navigate("/orders/" + orderId);
      } else if (paymentMethod === "PENDING") {
        // Lưu đơn hàng trước, chưa thanh toán
        alert("🎉 Đơn hàng đã được lưu! Bạn có thể thanh toán sau.");
        clearCart();
        navigate("/orders/" + orderId);
      }

    } catch (err) {
      console.error("Lỗi đặt hàng chi tiết:", err);

      let errorMessage = "Không thể đặt hàng! Vui lòng thử lại.";

      if (axios.isAxiosError(err)) {
        if (err.response) {
          console.error("Dữ liệu lỗi từ server:", err.response.data);
          if (err.response.data?.message) {
            errorMessage = `Không thể đặt hàng: ${err.response.data.message}`;
          } else if (err.response.status === 500) {
            errorMessage = "Lỗi máy chủ nội bộ (500). Vui lòng liên hệ hỗ trợ.";
          } else {
            errorMessage = `Lỗi từ máy chủ: Mã ${err.response.status}`;
          }
        } else if (err.request) {
          errorMessage =
            "Không thể kết nối đến máy chủ. Vui lòng kiểm tra kết nối mạng.";
        } else {
          errorMessage = `Lỗi không xác định: ${err.message}`;
        }
      }

      alert(`❌ ${errorMessage}`);
    }
  };

  return (
    <div className="container py-4">
      <h2>Thanh toán</h2>

      {cartItems.length === 0 ? (
        <p>Giỏ hàng trống</p>
      ) : (
        <div className="row">
          <div className="col-lg-7">
            <div className="card p-3 shadow-sm mb-4">
              <h4>Thông tin khách hàng</h4>
              <div className="mb-3">
                <label htmlFor="customerName" className="form-label">Họ và tên</label>
                <input
                  type="text"
                  className="form-control"
                  id="customerName"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="customerPhone" className="form-label">Số điện thoại</label>
                <input
                  type="tel"
                  className="form-control"
                  id="customerPhone"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="shippingAddress" className="form-label">Địa chỉ giao hàng</label>
                <input
                  type="text"
                  className="form-control"
                  id="shippingAddress"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="card p-3 shadow-sm">
              <h4>Phương thức thanh toán</h4>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="paymentMethod"
                  id="paymentCOD"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <label className="form-check-label" htmlFor="paymentCOD">
                  Thanh toán khi nhận hàng (COD)
                </label>
              </div>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="paymentMethod"
                  id="paymentVNPAY"
                  value="VNPAY"
                  checked={paymentMethod === "VNPAY"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <label className="form-check-label" htmlFor="paymentVNPAY">
                  Thanh toán VNPay
                </label>
              </div>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="paymentMethod"
                  id="paymentPENDING"
                  value="PENDING"
                  checked={paymentMethod === "PENDING"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <label className="form-check-label" htmlFor="paymentPENDING">
                  Chưa thanh toán (Lưu đơn hàng)
                </label>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card p-3 shadow-sm mb-4">
              <h4>Đơn hàng của bạn</h4>
              {cartItems.map(item => (
                <div
                  key={item.id}
                  className="d-flex align-items-center border-bottom py-2"
                >
                  <img
                    src={item.image || "/placeholder.png"}
                    alt={item.name}
                    width="70"
                    className="me-3 rounded"
                  />
                  <div>
                    <p className="m-0 fw-bold">{item.name}</p>
                    <small>{item.price.toLocaleString()} ₫</small>
                  </div>
                  <div className="ms-auto fw-bold">x{item.qty}</div>
                </div>
              ))}
            </div>

            <div className="card p-3 shadow-sm">
              <h4>Tổng thanh toán</h4>
              <p className="fs-4 text-danger fw-bold">
                {getTotalAmount().toLocaleString()} ₫
              </p>

              <button
                onClick={handleOrder}
                className="btn btn-danger w-100 btn-lg mt-2"
              >
                HOÀN TẤT ĐẶT HÀNG
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CheckoutPage;
