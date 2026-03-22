// src/pages/admin/Product/ProductVariantList.js

import { useNavigate } from 'react-router-dom';
import ProductVariantForm from '../../../components/admin/Product/ProductVariantForm';
import { productVariantService } from '../../../services/productvariantservice';
import React, { useState, useEffect, useCallback } from 'react';

// Nhận productId từ props (từ component cha ProductDetailEdit.js)
function ProductVariantList({ productId }) {

    const navigate = useNavigate();

    // --- KHAI BÁO STATE ---
    const [variants, setVariants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [showForm, setShowForm] = useState(false);
    const [editingVariant, setEditingVariant] = useState(null);
    const normalizeVariantImageUrl = (url) => {
        if (!url) return '';
        // Nếu đã là URL đầy đủ, trả về nguyên mẫu
        if (url.startsWith('http://') || url.startsWith('https://')) {
            return url;
        }
        return `http://localhost:8080${url.startsWith('/') ? '' : '/'}${url}`;
    };

    // --- Hàm fetchVariants ---
    const fetchVariants = useCallback(async () => {
        if (!productId) {
            console.log("Chưa có ID sản phẩm được truyền qua props, bỏ qua fetch.");
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const data = await productVariantService.getVariantsByProductId(productId);

            if (data === null || data.length === 0) {
                setVariants([]);
            } else {
                setVariants(data);
            }
        } catch (err) {
            setError("Không thể tải danh sách biến thể. (Vui lòng kiểm tra console log)");
            console.error("Error fetching product variants:", err);
        } finally {
            setLoading(false);
        }
    }, [productId]);

    useEffect(() => {
        fetchVariants();
    }, [fetchVariants]);

    // --- CÁC HÀM XỬ LÝ SỰ KIỆN ---

    const handleAddVariant = () => {
        console.log("Nút thêm biến thể đã được click!");
        setEditingVariant(null);
        setShowForm(true);
    };

    const handleEditVariant = (variant) => {
        setEditingVariant(variant);
        setShowForm(true);
    };

    const handleDeleteVariant = async (variantId) => {
        if (!window.confirm(`Bạn có chắc muốn xóa biến thể ID: ${variantId} này không?`)) {
            return;
        }
        try {
            await productVariantService.remove(variantId);
            alert("Xóa biến thể thành công!");
            fetchVariants(); // Tải lại danh sách
        } catch (err) {
            setError("Không thể xóa biến thể.");
            console.error("Error deleting variant:", err);
            alert("Xóa biến thể thất bại!");
        }
    };

    const handleFormSubmit = () => {
        setEditingVariant(null);
        setShowForm(false);
        fetchVariants(); // Tải lại danh sách
    };

    // ✨ HÀM MỚI: Định dạng dung lượng thêm GB/TB ✨
    const formatCapacity = (capacity) => {
        if (!capacity) return 'N/A';
        // Kiểm tra xem giá trị có phải là số không
        const numericCapacity = parseFloat(capacity);

        if (isNaN(numericCapacity)) {
            // Nếu không phải là số (ví dụ: "1TB" đã có sẵn), trả về nguyên mẫu
            return capacity;
        }

        // Nếu là số, thêm đơn vị (Giả định 1000GB = 1TB)
        if (numericCapacity >= 1000 && numericCapacity % 1000 === 0) {
            // Ví dụ: 1000 -> 1TB, 2000 -> 2TB
            return `${numericCapacity / 1000}TB`;
        }

        // Mặc định hoặc giá trị nhỏ hơn 1000 là GB
        return `${capacity}GB`;
    };

    // --- JSX và Styles ---
    if (loading) return <div style={{ textAlign: 'center', padding: '20px' }}>Đang tải biến thể...</div>;
    if (error) return <div style={{ color: 'red', textAlign: 'center', padding: '20px' }}>Lỗi: {error}</div>;

    const buttonStyle = {
        padding: '10px 15px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontWeight: 'bold',
        transition: 'background-color 0.3s'
    };

    const backButtonStyle = {
        ...buttonStyle,
        backgroundColor: '#6c757d',
        color: 'white',
    };

    const addButtonStyle = {
        ...buttonStyle,
        backgroundColor: '#007bff',
        color: 'white',
    };

    const actionButtonStyle = {
        padding: '5px 10px',
        border: '1px solid #ddd',
        borderRadius: '3px',
        cursor: 'pointer',
        marginRight: '5px'
    };


    return (
        <div style={{ maxWidth: '1200px', margin: 'auto', padding: '20px' }}>
            <h2 style={{ marginBottom: '25px', color: '#333' }}>Quản lý Biến thể cho Sản phẩm ID: **{productId}**</h2>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <button
                    onClick={() => navigate(-1)}
                    style={backButtonStyle}
                >
                    &larr; Quay lại Sản phẩm
                </button>
                <button
                    onClick={handleAddVariant}
                    style={addButtonStyle}
                >
                    Thêm Biến thể mới
                </button>
            </div>

            {/* HIỂN THỊ FORM KHI showForm = true */}
            {showForm && (
                <ProductVariantForm
                    productId={productId}
                    variantToEdit={editingVariant}
                    onClose={() => {
                        setShowForm(false);
                        setEditingVariant(null);
                    }}
                    onSubmitSuccess={handleFormSubmit}
                />
            )}

            {/* HIỂN THỊ CẢNH BÁO KHI KHÔNG CÓ BIẾN THỂ VÀ FORM ĐANG ẨN */}
            {!showForm && variants.length === 0 && (
                <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', textAlign: 'center', backgroundColor: '#fffbe6', marginTop: '20px' }}>
                    <p style={{ color: '#856404' }}>Chưa có biến thể nào cho sản phẩm này.</p>
                    <button
                        onClick={handleAddVariant}
                        style={{ ...addButtonStyle, backgroundColor: '#28a745', marginTop: '10px' }}
                    >
                        Tạo biến thể đầu tiên
                    </button>
                </div>
            )}


            {/* HIỂN THỊ BẢNG KHI CÓ BIẾN THỂ VÀ FORM ĐANG ẨN */}
            {!showForm && variants.length > 0 && (
                <div style={{
                    backgroundColor: '#fff',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                    overflowX: 'auto',
                    marginTop: '20px',
                }}>
                    <table style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        textAlign: 'left',
                    }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f0f2f5' }}>
                                <th style={{ padding: '15px 20px', borderBottom: '1px solid #ddd', color: '#555' }}>ID</th>
                                <th style={{ padding: '15px 20px', borderBottom: '1px solid #ddd', color: '#555' }}>Màu sắc</th>
                                <th style={{ padding: '15px 20px', borderBottom: '1px solid #ddd', color: '#555' }}>Dung lượng</th>
                                <th style={{ padding: '15px 20px', borderBottom: '1px solid #ddd', color: '#555' }}>Giá</th>
                                <th style={{ padding: '15px 20px', borderBottom: '1px solid #ddd', color: '#555' }}>Tồn kho</th>
                                <th style={{ padding: '15px 20px', borderBottom: '1px solid #ddd', color: '#555' }}>Hình ảnh</th>
                                <th style={{ padding: '15px 20px', borderBottom: '1px solid #ddd', color: '#555', width: '150px' }}>Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {variants.map((variant) => (
                                <tr key={variant.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '15px 20px', color: '#666' }}>{variant.id}</td>
                                    <td style={{ padding: '15px 20px', color: '#333' }}>{variant.color}</td>
                                    {/* ✨ SỬ DỤNG HÀM FORMAT Ở ĐÂY ✨ */}
                                    <td style={{ padding: '15px 20px', color: '#333' }}>
                                        {formatCapacity(variant.capacity)}
                                    </td>
                                    <td style={{ padding: '15px 20px', color: '#333' }}>
                                        {variant.price ? variant.price.toLocaleString('vi-VN') + ' ₫' : 'N/A'}
                                    </td>
                                    <td style={{ padding: '15px 20px', color: '#333' }}>{variant.stock}</td>
                                    <td style={{ padding: '15px 20px' }}>
                                        {variant.imageUrl ? (
                                            <img
                                                src={variant.imageUrl}
                                                alt={variant.color || 'Variant Image'}
                                                style={{
                                                    width: '60px',
                                                    height: '60px',
                                                    objectFit: 'cover',
                                                    borderRadius: '6px'
                                                }}
                                            />
                                        ) : (
                                            "Không ảnh"
                                        )}
                                    </td>

                                    <td style={{ padding: '15px 20px', display: 'flex', gap: '8px' }}>
                                        <button
                                            onClick={() => handleEditVariant(variant)}
                                            style={{ ...actionButtonStyle, backgroundColor: '#ffc107', color: 'white' }}
                                        >
                                            Sửa
                                        </button>
                                        <button
                                            onClick={() => handleDeleteVariant(variant.id)}
                                            style={{ ...actionButtonStyle, backgroundColor: '#dc3545', color: 'white' }}
                                        >
                                            Xóa
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default ProductVariantList;