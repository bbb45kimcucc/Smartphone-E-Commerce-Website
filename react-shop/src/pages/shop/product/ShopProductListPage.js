import React, { useEffect, useState } from 'react';
import { productService } from '../../../services/shop/productService';
import '../../shop/product/productlistpage.css';
import { useAuth } from "../../../components/Auth/AuthContext";
import LoginPromptModal from '../LoginPromptModal';

const formatCurrency = (amount) => {
    if (amount === null || amount === undefined) return '0 đ';
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        minimumFractionDigits: 0,
    }).format(amount);
};

function ShopProductListPage() {
    const { user } = useAuth();

    const [products, setProducts] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

    // ⭐ SỬA handleWishlistClick
    const handleWishlistClick = (product) => {
        if (!user || !user.token) {
            setIsLoginModalOpen(true); // mở modal thay vì alert
            return;
        }

        alert(`❤️ Đã thêm "${product.name}" vào danh sách yêu thích!`);
    };

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const data = await productService.getAll();
            setProducts(data);
        } catch (err) {
            setError('Không thể tải danh sách sản phẩm. Vui lòng thử lại sau.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <section className="product-list-section">
            <div className="container">
                <h2 className="text-center">Tất Cả Sản Phẩm</h2>

                {loading && <p className="text-center text-muted">Đang tải sản phẩm...</p>}
                {error && <p className="text-center text-danger">Lỗi: {error}</p>}

                {!loading && !error && (
                    <div className="row g-4 product-grid-container">
                        {products.length > 0 ? (
                            products.map((product) => {
                                const productName = product.name || product.product_name;
                                const originalPrice = product.price;
                                const salePrice = product.salePrice || product.sale_price;
                                const finalPrice = salePrice > 0 ? salePrice : originalPrice;
                                const imageUrl =
                                    product.imageUrl || product.image || "https://via.placeholder.com/100x100?text=No+Image";
                                const productSlug = product.slug || product.id;
                                const discount =
                                    salePrice && salePrice < originalPrice
                                        ? Math.round(((originalPrice - salePrice) / originalPrice) * 100)
                                        : 0;

                                return (
                                    <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                                        <div className="product-card-vertical">
                                            {discount > 0 && (
                                                <span className="badge bg-danger">Giảm {discount}%</span>
                                            )}
                                            <span className="badge-installment">Trả góp 0%</span>

                                            <a href={`/shop/detail/${productSlug}`}>
                                                <img
                                                    src={imageUrl}
                                                    alt={productName}
                                                    className="product-img-vertical"
                                                />
                                            </a>

                                            <div className="product-info-vertical">
                                                <h6 className="card-title-vertical">
                                                    <a
                                                        href={`/shop/detail/${productSlug}`}
                                                        className="text-decoration-none text-dark"
                                                    >
                                                        {productName}
                                                    </a>
                                                </h6>

                                                {product.description && (
                                                    <p className="product-description-short">
                                                        {product.description}
                                                    </p>
                                                )}

                                                <div className="price-section-vertical">
                                                    {salePrice && salePrice > 0 ? (
                                                        <>
                                                            <span className="current-price-vertical">
                                                                {formatCurrency(finalPrice)}
                                                            </span>
                                                            <span className="original-price-vertical">
                                                                {formatCurrency(originalPrice)}
                                                            </span>
                                                        </>
                                                    ) : (
                                                        <span className="current-price-vertical">
                                                            {formatCurrency(originalPrice)}
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="rating-section">
                                                    <span className="stars">★ 5</span>

                                                    {/* 🩷 NÚT YÊU THÍCH DÙNG MODAL */}
                                                    <button
                                                        className="wishlist-btn"
                                                        onClick={() => handleWishlistClick(product)}
                                                    >
                                                        ♡ Yêu thích
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <p className="text-center text-muted fs-5 col-12">
                                Không có sản phẩm nào được tìm thấy.
                            </p>
                        )}
                    </div>
                )}
            </div>

            {/* ⭐ MODAL SMEMBER */}
            <LoginPromptModal
                open={isLoginModalOpen}
                onClose={() => setIsLoginModalOpen(false)}
                onLogin={() => (window.location.href = "/login")}
                onRegister={() => (window.location.href = "/register")}
            />
        </section>
    );
}

export default ShopProductListPage;
