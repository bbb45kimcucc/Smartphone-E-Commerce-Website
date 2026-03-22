import React from "react";

function LoginPromptModal({ open, onClose, onLogin, onRegister }) {
  if (!open) return null;

  return (
    <div style={{
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000
    }}>
      <div style={{
        background: "#fff",
        borderRadius: "8px",
        padding: "30px",
        width: "350px",
        textAlign: "center",
        position: "relative"
      }}>
        <button onClick={onClose} style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          border: "none",
          background: "none",
          fontSize: "18px",
          cursor: "pointer"
        }}>×</button>

        <h2 style={{ color: "#d50032" }}>Smember</h2>

        <img
          src="/path/to/mascot.png"
          alt="mascot"
          style={{ width: "80px", margin: "15px 0" }}
        />

        <p>Vui lòng đăng nhập tài khoản Smember để xem ưu đãi và thanh toán dễ dàng hơn.</p>

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
          <button
            onClick={onRegister}
            style={{
              flex: 1,
              marginRight: "5px",
              border: "1px solid #d50032",
              color: "#d50032",
              padding: "8px",
              borderRadius: "4px",
              cursor: "pointer",
              background: "white"
            }}
          >
            Đăng ký
          </button>

          <button
            onClick={onLogin}
            style={{
              flex: 1,
              marginLeft: "5px",
              background: "#ff4500",
              border: "none",
              color: "white",
              padding: "8px",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Đăng nhập
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPromptModal;
