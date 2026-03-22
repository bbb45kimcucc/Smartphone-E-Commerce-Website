import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { productService } from "../../services/productService";

function ShopPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const params = new URLSearchParams(location.search);

  // Lấy ID danh mục từ query
  const categoryId = params.get("categoryId");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);

      try {
        let data = [];

        if (categoryId && categoryId !== "undefined") {
          data = await productService.getByCategoryId(categoryId);
        } else {
          data = await productService.getAll();
        }

        setProducts(data);
      } catch (error) {
        console.error("Lỗi khi tải sản phẩm:", error);
      }

      setLoading(false);
    };

    fetchProducts();
  }, [categoryId]);

  return (
    <div style={{ padding: "20px" }}>
      {/* CSS CHUNG NGAY TRONG FILE */}
      <style>{`
        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }

        .product-card {
          background: #fff;
          padding: 15px;
          border-radius: 10px;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
          text-align: center;
          transition: 0.25s ease;
          cursor: pointer;
          border: 1px solid #eee;
        }

        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.15);
        }

        .product-card img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          border-radius: 8px;
        }

        .product-card h4 {
          font-size: 18px;
          margin-top: 10px;
          font-weight: 600;
          color: #333;
        }

        .product-card p {
          margin-top: 5px;
          font-size: 16px;
          color: #e91e63;
          font-weight: bold;
        }
      `}</style>

      <h2>
        {categoryId && categoryId !== "undefined"
          ? `Sản phẩm thuộc danh mục ID: ${categoryId}`
          : "Tất cả sản phẩm"}
      </h2>

      {loading ? (
        <p>Đang tải sản phẩm...</p>
      ) : products.length === 0 ? (
        <p>Không có sản phẩm nào.</p>
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <div key={p.id} className="product-card">
              <img src={p.imageUrl} alt={p.name} />
              <h4>{p.name}</h4>
              <p>{Number(p.price).toLocaleString()} đ</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ShopPage;
