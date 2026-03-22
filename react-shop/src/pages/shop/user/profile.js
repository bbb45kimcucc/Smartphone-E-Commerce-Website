import React, { useEffect, useState } from "react";
import { FaUser, FaEnvelope, FaPhone, FaCalendarAlt, FaSpinner } from "react-icons/fa";
import UserService from "../../../services/shop/userService";
import { useAuth } from "../../../components/Auth/AuthContext";

const Profile = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            setLoading(true);
            try {
                const res = await UserService.getProfile(user.token);
                console.log(">>> [Profile] API trả về:", res.data);

                setProfile(res.data);
            } catch (err) {
                console.log(">>> Lỗi fetch profile:", err);
                setError("Không thể tải thông tin hồ sơ.");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [user]);

    const formatDate = (dateString) => {
        if (!dateString) return "Chưa có";
        const d = new Date(dateString);
        if (isNaN(d)) return "Chưa có";
        return d.toLocaleDateString("vi-VN");
    };

    return (
        <div className="profile-container">
            <h2 className="profile-title">Thông tin cá nhân</h2>

            {loading && <div className="profile-loading"><FaSpinner className="spin" /> Đang tải...</div>}
            {error && <div className="profile-error">{error}</div>}

            {profile && (
                <div className="profile-card">

                    <div className="profile-row">
                        <FaUser className="profile-icon" />
                        <span className="profile-label">Tên tài khoản:</span>
                        <span className="profile-value">{profile.username || "Không có"}</span>
                    </div>

                    <div className="profile-row">
                        <FaEnvelope className="profile-icon" />
                        <span className="profile-label">Email:</span>
                        <span className="profile-value">{profile.email || "Không có"}</span>
                    </div>

                    <div className="profile-row">
                        <FaPhone className="profile-icon" />
                        <span className="profile-label">Số điện thoại:</span>
                        <span className="profile-value">{profile.phone || "Chưa cập nhật"}</span>
                    </div>

                    <div className="profile-row">
                        <FaCalendarAlt className="profile-icon" />
                        <span className="profile-label">Ngày tạo:</span>
                        <span className="profile-value">{formatDate(profile.createdAt)}</span>
                    </div>
                </div>
            )}

            <style>{`
        .profile-container {
          max-width: 600px;
          margin: 120px auto 50px;
          padding: 30px 25px;
          background: #fff;
          border-radius: 10px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto;
          text-align: center;
        }
        .profile-title {
          font-size: 2em;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 25px;
        }
        .profile-card {
          margin-top: 10px;
          padding: 20px;
          border-radius: 8px;
          background: #f8f9fa;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .profile-row {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.05em;
        }
        .profile-label {
          font-weight: 600;
          color: #555;
        }
        .profile-value {
          color: #2c3e50;
        }
        .profile-icon {
          color: #007bff;
        }
        .profile-loading, .profile-error {
          margin-top: 15px;
          padding: 12px;
          border-radius: 6px;
        }
        .profile-loading {
          background: #e8f0fe;
          color: #0b57d0;
        }
        .spin {
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
        </div>
    );
};

export default Profile;
