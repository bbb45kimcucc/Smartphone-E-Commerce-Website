// src/admin/ProductList.jsx (hoặc src/pages/admin/ProductList.jsx)
import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { productService } from '../../../services/productService';
// import { categoryService } from '../../../services/categoryService'; // Không cần nếu không lọc theo danh mục

function ProductListPage() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // ************ ĐÃ LOẠI BỎ CÁC STATE SAU: ************
    // const [searchTerm, setSearchTerm] = useState('');
    // const [minPrice, setMinPrice] = useState('');
    // const [maxPrice, setMaxPrice] = useState('');
    // const [categories, setCategories] = useState([]);
    // const [selectedCategoryId, setSelectedCategoryId] = useState('');
    // const [sortBy, setSortBy] = useState('');
    // const [sortOrder, setSortOrder] = useState('asc');

    // Hàm fetch dữ liệu cơ bản (chỉ lấy TẤT CẢ)
    const fetchData = useCallback(async () => {
        setIsLoading(true);
        try {
            // Gọi hàm getAll để lấy tất cả sản phẩm
            const productsData = await productService.getAll();
            setProducts(productsData);

            // ************ ĐÃ LOẠI BỎ PHẦN FETCH CATEGORIES ************

        } catch (error) {
            console.error('Lỗi khi lấy dữ liệu:', error);
            alert('Có lỗi xảy ra khi tải dữ liệu.');
        } finally {
            setIsLoading(false);
        }
    }, []); // Dependency rỗng vì không phụ thuộc vào bất kỳ state lọc/sắp xếp nào

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleDelete = async (productId) => {
        if (window.confirm('Chuyển sản phẩm này vào thùng rác?')) {
            try {
                await productService.softDelete(productId);
                alert('Sản phẩm đã chuyển vào thùng rác!');

                fetchData();          // Cập nhật danh sách sản phẩm
                fetchTrashCount();    // 🔥 Cập nhật số lượng sản phẩm trong thùng rác

            } catch (error) {
                console.error('Lỗi khi xóa sản phẩm:', error);
                alert('Có lỗi xảy ra khi xóa.');
            }
        }
    };

    const [trashCount, setTrashCount] = useState(0);

    useEffect(() => {
        fetchTrashCount();
    }, []);

    const fetchTrashCount = async () => {
        try {
            const response = await productService.getDeletedProducts();
            setTrashCount(response.length);
        } catch (error) {
            console.error("Lỗi lấy trash count:", error);
        }
    };


    // Chuyển đến trang quản lý biến thể
    const handleManageVariants = (productId) => {
        navigate(`/admin/products/${productId}/variants`);
    };

    // ************ ĐÃ LOẠI BỎ CSS CỦA SORTBUTTON VÀ THAY ĐỔI thStyle ************

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: 'auto' }}>
            <h2 style={{ marginBottom: '25px', color: '#333', borderBottom: '1px solid #eee', paddingBottom: '15px' }}>Quản lý Sản phẩm</h2>

            {/* ************ ĐÃ LOẠI BỎ Filter and Search Section ************ */}

            {/* Action Buttons */}
            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <Link to="/admin/products/add">
                    <button
                        style={{
                            padding: '10px 15px',
                            backgroundColor: '#007bff',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            fontSize: '0.95em',
                            transition: 'background-color 0.2s',
                        }}
                    >
                        Thêm sản phẩm mới
                    </button>
                </Link>
                <Link to="/admin/products/trash" style={{ position: "relative", display: "inline-block" }}>

                    <span style={{ fontSize: '24px' }}>🗑️</span>
                    {trashCount > 0 && (
                        <span style={{
                            position: 'absolute',
                            top: '-5px',
                            right: '-10px',
                            background: 'red',
                            padding: '3px 6px',
                            borderRadius: '50%',
                            color: 'white',
                            fontSize: '12px',
                            fontWeight: 'bold',
                            minWidth: '20px',
                            textAlign: 'center',
                        }}>
                            {trashCount}

                        </span>

                    )}
                </Link>



            </div>


            {/* Product Table */}
            {isLoading ? (
                <p style={{ textAlign: 'center', padding: '30px', fontSize: '1.1em', color: '#666' }}>Đang tải sản phẩm...</p>
            ) : products.length > 0 ? (
                <div style={{
                    backgroundColor: '#fff',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                    overflowX: 'auto',
                }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f0f2f5' }}>
                                <th style={thStyleNoSort}>ID</th>
                                <th style={thStyleNoSort}>Hình ảnh</th>
                                <th style={thStyleNoSort}>Tên sản phẩm</th>
                                <th style={thStyleNoSort}>Giá</th>
                                <th style={thStyleNoSort}>Danh mục</th>

                                <th style={thStyleNoSort}>Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((p) => {
                                const imageUrl = p.imageUrl || p.image;
                                const categoryName = p.categoryName || 'Chưa có danh mục'; return (
                                    <tr key={p.id} style={{ borderBottom: '1px solid #eee' }}>
                                        <td style={tdStyle}>{p.id}</td>
                                        <td style={tdStyle}>
                                            {p.imageUrl ? (
                                                <img
                                                    src={encodeURI(p.imageUrl)} // encode URI để tránh lỗi URL
                                                    alt={p.name}
                                                    style={{
                                                        width: "80px",
                                                        height: "80px",
                                                        objectFit: "cover",
                                                        borderRadius: "4px",
                                                    }}
                                                />
                                            ) : (
                                                <span style={{ color: "#aaa" }}>Không có ảnh</span>
                                            )}
                                        </td>
                                        <td style={tdStyle}>{p.name}</td>
                                        <td style={tdStyle}>
                                            {p.price !== undefined && p.price !== null
                                                ? p.price.toLocaleString('vi-VN') + " ₫"
                                                : 'N/A'}
                                        </td>
                                        <td style={tdStyle}>{categoryName}</td>
                                        <td style={tdStyle}>
                                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                                <Link
                                                    to={`/admin/products/edit/${p.id}`}
                                                    style={editButtonStyle}
                                                >
                                                    Sửa
                                                </Link>
                                                <Link
                                                    to={`/admin/products/view/${p.id}`}
                                                    style={editButtonStyle}
                                                >
                                                    Chi tiết
                                                </Link>


                                                <button
                                                    onClick={() => handleDelete(p.id)}
                                                    style={deleteButtonStyle}
                                                >
                                                    Xóa
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            ) : (
                <p style={{ textAlign: 'center', padding: '30px', fontSize: '1.1em', color: '#666' }}>Không có sản phẩm nào.</p>
            )}
        </div>
    );
}

// CSS inline tái sử dụng
const thStyleNoSort = {
    padding: '15px 20px',
    textAlign: 'left',
    backgroundColor: '#f0f2f5',
    borderBottom: '1px solid #ddd',
    color: '#555',
    fontSize: '0.95em',
};
const tdStyle = {
    padding: '12px 20px',
    borderBottom: '1px solid #eee',
    color: '#333',
    verticalAlign: 'middle',
};

// CSS cho các nút hành động (để code gọn hơn)
const baseButtonStyle = {
    padding: '6px 10px',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '0.85em',
    textDecoration: 'none',
    transition: 'background-color 0.2s',
    color: 'white',
};
const editButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: '#ffc107',
};
const manageButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: '#17a2b8',
};
const deleteButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: '#dc3545',
};

export default ProductListPage;