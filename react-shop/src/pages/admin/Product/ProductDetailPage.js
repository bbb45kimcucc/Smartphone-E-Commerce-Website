import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productService } from '../../../services/productService';
import { categoryService } from '../../../services/categoryService';
import ProductVariantList from './ProductVariantList';

// CSS inline tái sử dụng
const detailItemStyle = {
    marginBottom: '15px',
};
const detailLabelStyle = {
    fontWeight: 'bold',
    marginRight: '5px',
};

function ProductDetailPage() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [categories, setCategories] = useState([]);
    
    // Giữ lại state categories để có thể tìm kiếm tên danh mục
    // Mặc dù không cần formData nữa, ta vẫn cần product object để hiển thị.

    useEffect(() => {
        fetchProductDetail();
        fetchCategories();
    }, [id]);

    const fetchProductDetail = async () => {
        try {
            const data = await productService.getById(id);

            if (!data || !data.id) {
                console.error('API không trả về dữ liệu sản phẩm hợp lệ:', data);
                return;
            }

            setProduct(data);
            
        } catch (error) {
            console.error('Lỗi khi lấy chi tiết sản phẩm:', error);
        }
    };

    const fetchCategories = async () => {
        try {
            const data = await categoryService.getAll();
            setCategories(data);
        } catch (error) {
            console.error('Lỗi khi lấy danh sách danh mục:', error);
        }
    };

    const getImageUrl = (imagePath) => {
    if (!imagePath) return null;

    // Nếu backend trả FULL URL (bắt đầu bằng http) → dùng luôn
    if (imagePath.startsWith("http")) {
        return imagePath;
    }

    // Nếu backend chỉ trả tên file hoặc đường dẫn tương đối
    const fileName = imagePath.split('/').pop();
    return `http://localhost:8080/uploads/${encodeURIComponent(fileName)}`;
};

    if (!product) {
        return <div style={{ padding: '20px' }}>Đang tải chi tiết sản phẩm...</div>;
    }

    // ⭐ LOGIC TÍNH TOÁN TÊN DANH MỤC HIỂN THỊ ⭐
    // Sử dụng categoryId từ đối tượng product đã fetch
    const selectedCategoryId = product.categoryId || product.category?.id;
    const currentCategory = categories.find(cat => String(cat.id) === String(selectedCategoryId));
    const categoryNameDisplay = currentCategory 
        ? currentCategory.name 
        : product.category?.name || 'Chưa có danh mục';
    

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto', border: '1px solid #eee', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <Link to="/admin/products" style={{ textDecoration: 'none', color: '#007bff', marginBottom: '20px', display: 'inline-block' }}>
                &larr; Quay lại danh sách sản phẩm
            </Link>
            <h2 style={{ borderBottom: '1px solid #eee', paddingBottom: '15px', marginBottom: '20px' }}>Chi tiết Sản phẩm: **{product.name}**</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>

                {/* Cột 1: Hiển thị chi tiết sản phẩm chính */}
                <div>
                    <h3 style={{ borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>Thông tin Cơ bản</h3>

                    <div style={detailItemStyle}><span style={detailLabelStyle}>ID:</span> {product.id}</div>
                    <div style={detailItemStyle}><span style={detailLabelStyle}>Tên:</span> {product.name}</div>
                    <div style={detailItemStyle}><span style={detailLabelStyle}>Giá:</span> {product.price}</div>
                    <div style={detailItemStyle}><span style={detailLabelStyle}>Danh mục:</span> **{categoryNameDisplay}**</div>
                    <div style={detailItemStyle}>
                        <span style={detailLabelStyle}>Mô tả:</span> <p style={{ whiteSpace: 'pre-wrap', margin: '0', padding: '0' }}>{product.description || 'Chưa có mô tả'}</p>
                    </div>
                    
                    <div style={detailItemStyle}>
                        <span style={detailLabelStyle}>Hình ảnh:</span> <br />
                        {(product.imageUrl || product.image) && (
                            <img
                                src={getImageUrl(product.imageUrl || product.image)}
                                alt={product.name}
                                style={{ width: '200px', height: 'auto', objectFit: 'contain', border: '1px solid #ddd', marginTop: '10px' }}
                            />
                        )}
                    </div>
                    
                    {/* Thêm nút Chỉnh sửa (điều hướng) */}
                    <Link to={`/admin/products/edit/${id}`} style={{ textDecoration: 'none', display: 'inline-block', marginTop: '20px' }}>
                        <button
                            style={{
                                padding: '8px 15px',
                                backgroundColor: '#007bff',
                                color: 'white',
                                border: 'none',
                                borderRadius: '5px',
                                cursor: 'pointer',
                            }}
                        >
                            Chuyển sang trang Chỉnh sửa
                        </button>
                    </Link>

                </div>

                {/* Cột 2: Danh sách Biến thể */}
                <div>
                    <ProductVariantList
                        productId={id}
                    />
                </div>
            </div>
        </div>
    );
}

export default ProductDetailPage;