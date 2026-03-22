import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useCart } from "../../../contexts/CartContext";

// --- Hàm tiện ích ---
const getUniqueAttributes = (variants, key) => {
    return [...new Set(variants.map(v => v[key]))].filter(Boolean).sort();
};

const formatCapacity = (capacity) => {
    if (!capacity) return 'N/A';
    const numericCapacity = parseFloat(capacity);
    if (isNaN(numericCapacity)) return capacity;
    if (numericCapacity >= 1000 && numericCapacity % 1000 === 0) {
        return `${numericCapacity / 1000}TB`;
    }
    return `${capacity}GB`;
};

function ShopProductDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const user = JSON.parse(localStorage.getItem("user"));
    const [showLoginPrompt, setShowLoginPrompt] = useState(false);

    const [product, setProduct] = useState(null);
    const [variants, setVariants] = useState([]);
    const [relatedProducts, setRelatedProducts] = useState([]);

    const [selectedColor, setSelectedColor] = useState(null);
    const [selectedCapacity, setSelectedCapacity] = useState(null);
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [loading, setLoading] = useState(true);

    const uniqueColors = getUniqueAttributes(variants, 'color');
    const uniqueCapacities = getUniqueAttributes(variants, 'capacity');

    const findMatchingVariant = useCallback((color, capacity, currentVariants) => {
        const hasCapacity = getUniqueAttributes(currentVariants, 'capacity').length > 0;
        const hasColor = getUniqueAttributes(currentVariants, 'color').length > 0;

        if (hasCapacity && capacity && color) {
            return currentVariants.find(v =>
                v.color === color && v.capacity === capacity
            );
        }
        if (hasColor && color && !hasCapacity) {
            return currentVariants.find(v => v.color === color);
        }
        if (currentVariants.length === 1) {
            return currentVariants[0];
        }
        return null;
    }, []);

    // --- TẢI DỮ LIỆU ---
    useEffect(() => {
        setLoading(true);
        axios.all([
            axios.get(`http://localhost:8080/api/products/${id}`),
            axios.get(`http://localhost:8080/api/products/${id}/variants`)
        ])
            .then(
                axios.spread((productRes, variantsRes) => {
                    setProduct(productRes.data);

                    const loadedVariants = variantsRes.data;
                    setVariants(loadedVariants);

                    if (loadedVariants.length > 0) {
                        const defaultColor = getUniqueAttributes(loadedVariants, 'color')[0];
                        const defaultCapacity = getUniqueAttributes(loadedVariants, 'capacity')[0];

                        setSelectedColor(defaultColor || null);
                        setSelectedCapacity(defaultCapacity || null);

                        const defaultVariant = findMatchingVariant(defaultColor, defaultCapacity, loadedVariants);
                        setSelectedVariant(defaultVariant || null);
                    }

                    // --- LẤY SẢN PHẨM LIÊN QUAN THEO CATEGORY ---
                    axios.get(`http://localhost:8080/api/products/category/${productRes.data.categoryId}`)
                        .then(res => {
                            const filtered = res.data.filter(p => p.id != id);
                            setRelatedProducts(filtered);
                        });

                    setLoading(false);
                })
            )
            .catch(err => {
                console.error("Lỗi khi tải chi tiết sản phẩm:", err);
                setLoading(false);
                setProduct(null);
            });
    }, [id, findMatchingVariant]);

    useEffect(() => {
        if (variants.length > 0) {
            const variant = findMatchingVariant(selectedColor, selectedCapacity, variants);
            setSelectedVariant(variant || null);
        }
    }, [selectedColor, selectedCapacity, variants, findMatchingVariant]);

    // --- CHECKOUT ---
    const handleCheckout = () => {
        if (!user) {
            setShowLoginPrompt(true);
            return;
        }
        navigate("/checkout", {
            state: { product, selectedVariant }
        });
    };

    // --- ADD CART ---
    const handleAddToCart = () => {
        if (!selectedVariant) {
            alert("Vui lòng chọn tùy chọn trước!");
            return;
        }

        addToCart({
            id: selectedVariant.id,
            name: `${product.name} - ${selectedVariant.color} - ${formatCapacity(selectedVariant.capacity)}`,
            image: selectedVariant.imageUrl || product.imageUrl || null,
            price: selectedVariant.price
        }, 1);

        alert("Đã thêm vào giỏ hàng!");
    };

    if (loading) {
        return <div className="container py-5 text-center">Đang tải chi tiết sản phẩm...</div>;
    }

    if (!product) {
        return <div className="container py-5 text-center text-danger">Không tìm thấy sản phẩm.</div>;
    }

    return (
        <div className="container py-4">

            {/* ================================
                CHI TIẾT SẢN PHẨM
            ================================= */}
            <div className="row">
                {/* Hình ảnh */}
                <div className="col-lg-6">
                    {selectedVariant && selectedVariant.imageUrl ? (
                        <div className="product-image-display border p-2 rounded shadow-sm">
                            <img
                                src={selectedVariant.imageUrl}
                                alt={product.name}
                                className="img-fluid"
                            />
                        </div>
                    ) : (
                        <div className="border p-5 text-center text-muted">
                            Vui lòng chọn tùy chọn để xem ảnh.
                        </div>
                    )}
                </div>

                {/* Thông tin */}
                <div className="col-lg-6 mt-4 mt-lg-0">
                    <h2 className="fw-bold mb-3">{product.name}</h2>

                    <h1 className="text-danger fw-bolder mb-4">
                        {selectedVariant
                            ? selectedVariant.price.toLocaleString('vi-VN') + " ₫"
                            : "Vui lòng chọn tùy chọn"}
                    </h1>

                    {/* Dung lượng */}
                    {uniqueCapacities.length > 0 && (
                        <div className="selection-group border p-3 rounded mb-4">
                            <h5 className="fw-semibold mb-3">
                                Dung lượng:{" "}
                                <span className="text-primary">{formatCapacity(selectedCapacity)}</span>
                            </h5>

                            <div className="d-flex flex-wrap">
                                {uniqueCapacities.map(cap => (
                                    <button
                                        key={cap}
                                        onClick={() => setSelectedCapacity(cap)}
                                        className={`btn me-2 mb-2 ${selectedCapacity === cap
                                            ? "btn-dark border border-2 border-primary"
                                            : "btn-outline-secondary"}`}
                                        style={{ minWidth: "80px" }}
                                    >
                                        {formatCapacity(cap)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Màu sắc */}
                    {uniqueColors.length > 0 && (
                        <div className="selection-group border p-3 rounded mb-4">
                            <h5 className="fw-semibold mb-3">
                                Màu sắc:{" "}
                                <span className="text-primary">{selectedColor}</span>
                            </h5>

                            <div className="d-flex flex-wrap">
                                {uniqueColors.map(color => (
                                    <button
                                        key={color}
                                        onClick={() => setSelectedColor(color)}
                                        className={`btn me-2 mb-2 ${selectedColor === color
                                            ? "btn-dark border border-2 border-primary"
                                            : "btn-outline-secondary"}`}
                                        style={{ minWidth: "80px" }}
                                    >
                                        {color}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Buy + Add Cart */}
                    <div className="action-area mt-4">
                        <p className={`fw-bold ${selectedVariant?.stock > 0 ? "text-success" : "text-danger"}`}>
                            {selectedVariant?.stock > 0 ? "✅ Còn hàng" : "❌ Tạm hết hàng"}
                        </p>

                        <button className="checkout-btn" onClick={handleCheckout}>
                            MUA NGAY
                        </button>

                        <button
                            className="btn btn-outline-primary btn-lg w-100 mt-2"
                            disabled={!selectedVariant || selectedVariant.stock === 0}
                            onClick={handleAddToCart}
                        >
                            THÊM VÀO GIỎ HÀNG
                        </button>
                    </div>
                </div>
            </div>

            {/* ================================
                MÔ TẢ SẢN PHẨM
            ================================= */}
            <div className="row mt-5">
                <div className="col-12">
                    <div className="card shadow-sm">
                        <div className="card-header bg-light">
                            <h4 className="mb-0">Thông tin sản phẩm</h4>
                        </div>
                        <div className="card-body">
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: product.description || "Sản phẩm này chưa có mô tả."
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* ================================
                SẢN PHẨM LIÊN QUAN
            ================================= */}
            <div className="mt-5">
                <h3 className="fw-bold mb-3">Sản phẩm liên quan</h3>

                <div className="row">
                    {relatedProducts.length === 0 && (
                        <p className="text-muted">Không có sản phẩm liên quan.</p>
                    )}

                    {relatedProducts.map(rp => (
                        <div className="col-6 col-md-4 col-lg-3 mb-4" key={rp.id}>
                            <Link to={`/product/${rp.id}`} className="text-decoration-none text-dark">
                                <div className="card h-100 shadow-sm">
                                    <img
                                        src={rp.imageUrl}
                                        className="card-img-top"
                                        alt={rp.name}
                                        style={{ height: "200px", objectFit: "contain" }}
                                    />
                                    <div className="card-body">
                                        <h6 className="card-title">{rp.name}</h6>
                                        <p className="text-danger fw-bold">
                                            {rp.price.toLocaleString("vi-VN")} ₫
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}

export default ShopProductDetailPage;
