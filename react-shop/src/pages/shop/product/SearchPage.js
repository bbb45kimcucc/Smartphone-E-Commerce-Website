import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { productService } from '../../../services/shop/productService';

function SearchPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const searchTerm = queryParams.get("search") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setProducts([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    productService.searchByName(searchTerm)
      .then((res) => setProducts(res))
      .finally(() => setLoading(false));
  }, [searchTerm]);

  return (
    <div style={{ padding: "30px 60px" }}>
      <h2 style={{ marginBottom: "20px" }}>
        Kết quả tìm kiếm cho: <strong>{searchTerm}</strong>
      </h2>

      {loading && <p>Đang tải...</p>}

      {!loading && products.length === 0 && (
        <p>Không tìm thấy sản phẩm nào.</p>
      )}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: "20px"
      }}>
        {products.map(p => (
          <div
            key={p.id}
            onClick={() => navigate(`/shop/${p.id}`)}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              cursor: "pointer",
              transition: "all .3s",
              textAlign: "center"
            }}
          >
            <img
              src={p.imageUrl}
              alt={p.name}
              style={{
                width: "140px",
                height: "140px",
                objectFit: "cover",
                marginBottom: "10px"
              }}
            />
            <h4 style={{ margin: "0 0 10px" }}>{p.name}</h4>
            <p style={{ fontWeight: "bold", color: "#007bff" }}>
              {p.price?.toLocaleString()}₫
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchPage;
