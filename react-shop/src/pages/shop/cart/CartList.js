import React, { useState, useEffect } from "react";
import { FaPlus, FaMinus, FaTrashAlt } from "react-icons/fa";
import LoginPromptModal from "../LoginPromptModal";
import "./CartList.css";
import { useAuth } from "../../../components/Auth/AuthContext";
import { useCart } from "../../../contexts/CartContext"; // Thêm dòng này

function CartList() {
  const { user } = useAuth();
  const { cartItems, increaseQty, decreaseQty, removeItem, getTotalAmount } = useCart(); // Lấy từ context
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  // Xóa các useEffect không cần thiết này vì giỏ hàng được quản lý bởi CartContext
  // useEffect(() => {
  //   const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
  //   setCartItems(savedCart);
  // }, []);

  // useEffect(() => {
  //   const loadCart = () => {
  //     const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
  //     setCartItems(savedCart);
  //   };
  //   loadCart();
  //   window.addEventListener("cart_updated", loadCart);
  //   return () => window.removeEventListener("cart_updated", loadCart);
  // }, []);

  const handleCheckout = () => {
    if (!user) {
      setShowLoginPrompt(true);
    } else {
      window.location.href = "/checkout";
    }
  };

  // Cập nhật các hàm này để sử dụng hàm từ CartContext
  const handleAdd = (id) => { // Truyền id thay vì index
    increaseQty(id);
  };

  const handleMinus = (id) => { // Truyền id thay vì index
    decreaseQty(id);
  };

  const handleRemove = (id) => { // Truyền id thay vì index
    removeItem(id);
  };

  return (
    <div className="cart-container">
      <h2>Giỏ hàng của bạn</h2>
      {cartItems.length === 0 ? (
        <p>Giỏ hàng trống</p>
      ) : (
        <ul className="cart-list">
          {cartItems.map((item) => ( // Không cần index nữa
            <li key={item.id} className="cart-item">
              {item.image && (
                <img src={item.image} alt={item.name} />
              )}
              <div className="cart-item-info">
                <p>{item.name}</p>
                <p>{item.price} ₫</p>
                <div className="cart-item-qty">
                  <button onClick={() => handleMinus(item.id)}><FaMinus /></button>
                  <span>{item.qty}</span> {/* Sử dụng item.qty từ context */}
                  <button onClick={() => handleAdd(item.id)}><FaPlus /></button>
                </div>
              </div>
              <button className="cart-item-remove" onClick={() => handleRemove(item.id)}>
                <FaTrashAlt />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="cart-actions">
        <button className="checkout-btn" onClick={handleCheckout}>
          Tiến hành thanh toán
        </button>
      </div>

      <LoginPromptModal
        open={showLoginPrompt}
        onClose={() => setShowLoginPrompt(false)}
        onLogin={() => (window.location.href = "/login")}
        onRegister={() => (window.location.href = "/register")}
      />
    </div>
  );
}

export default CartList;