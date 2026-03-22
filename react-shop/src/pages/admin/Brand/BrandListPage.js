// src/pages/Admin/Brand/BrandListPage.js
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { brandService } from '../../../services/brandService'; 
import BrandForm from '../../../components/admin/Brand/BrandForm';
// ĐÃ BỎ IMPORT AdminLayout

function BrandListPage() {
  const [brands, setBrands] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentBrand, setCurrentBrand] = useState(null);
  
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const isAdding = location.pathname === '/admin/brands/add'; 
  const isEditing = location.pathname.startsWith('/admin/brands/edit/');

  // --- Hàm fetch dữ liệu và logic CRUD (GIỮ NGUYÊN) ---
  // ... (Tương tự như CategoryListPage) ...
  const fetchBrands = async () => { /* ... */ };
  const fetchBrandById = async (brandId) => { /* ... */ };
  const handleSubmitBrand = async (brandData) => { /* ... */ };
  const handleDeleteBrand = async (brandId) => { /* ... */ };

  useEffect(() => { fetchBrands(); }, []);
  useEffect(() => {
    if (isEditing && id) {
      fetchBrandById(id);
    } else {
      setCurrentBrand(null);
    }
  }, [isEditing, id]);

  // --- Render UI: Form Add/Edit (HIỂN THỊ TRỰC TIẾP FORM) ---
  if (isAdding || isEditing) {
    return (
      <div style={{ padding: '20px' }}> {/* Thêm container cho form */}
        <BrandForm
          initialData={currentBrand}
          onSubmit={handleSubmitBrand}
          onCancel={() => navigate('/admin/brands')}
        />
      </div>
    );
  }

  // --- Render UI: Danh sách (HIỂN THỊ NỘI DUNG TRỰC TIẾP) ---
  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ marginBottom: '20px', fontSize: '2em' }}>Quản lý Thương hiệu</h2>
      <button
        onClick={() => navigate('/admin/brands/add')}
        style={{
          backgroundColor: '#007bff',
          color: 'white',
          padding: '10px 20px',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '20px',
        }}
      >
        Thêm thương hiệu mới
      </button>

      {loading && <p>Đang tải thương hiệu...</p>}
      {error && <p style={{ color: 'red' }}>Lỗi: {error}</p>}

      {!loading && !error && (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
          {/* ... THÊM NỘI DUNG TABLE CỦA BẠN VÀO ĐÂY ... */}
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>ID</th>
              <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Tên Thương hiệu</th>
              <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {brands.map((brand) => (
              <tr key={brand.id}>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{brand.id}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{brand.name}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                  <button onClick={() => navigate(`/admin/brands/edit/${brand.id}`)} style={{ marginRight: '5px' }}>Sửa</button>
                  <button onClick={() => handleDeleteBrand(brand.id)} style={{ backgroundColor: '#dc3545', color: 'white' }}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default BrandListPage;