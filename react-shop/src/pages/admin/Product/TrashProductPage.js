import React, { useEffect, useState } from 'react';
import { productService } from '../../../services/productService';
import { useNavigate } from 'react-router-dom';

function TrashProductPage() {
  const [deletedProducts, setDeletedProducts] = useState([]);
  const navigate = useNavigate();

  // 🔹 Lấy danh sách sản phẩm đã xóa
useEffect(() => {
  const fetchDeletedProducts = async () => {
    try {
      const products = await productService.getDeletedProducts();
      console.log("🧩 API trả về:", products); // ← xem có phải mảng hay không
      setDeletedProducts(products);
    } catch (error) {
      console.error('Lỗi khi tải danh sách sản phẩm đã xóa:', error);
    }
  };
  fetchDeletedProducts();
}, []);


  // 🔹 Khôi phục sản phẩm
  const handleRestore = async (id) => {
    try {
      await productService.restore(id);
      alert('✅ Khôi phục sản phẩm thành công!');
      setDeletedProducts((prev) => prev.filter(p => p.id !== id));
    } catch (error) {
      console.error(error);
      alert('❌ Lỗi khi khôi phục sản phẩm!');
    }
  };

  // 🔹 Xóa vĩnh viễn
  const handleDeleteForever = async (id) => {
    if (window.confirm('⚠️ Bạn có chắc muốn xóa vĩnh viễn sản phẩm này không?')) {
      try {
        await productService.deleteForever(id);
        alert('🗑️ Đã xóa vĩnh viễn sản phẩm!');
        setDeletedProducts((prev) => prev.filter(p => p.id !== id));
      } catch (error) {
        console.error(error);
        alert('❌ Lỗi khi xóa vĩnh viễn sản phẩm!');
      }
    }
  };

  return (
    <div className="trash-page" style={{ padding: '20px' }}>
      <h2>🗑️ Thùng rác sản phẩm</h2>

      {deletedProducts.length === 0 ? (
        <p>Không có sản phẩm nào trong thùng rác.</p>
      ) : (
        <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr style={{ backgroundColor: '#f3f3f3' }}>
              <th>ID</th>
              <th>Tên sản phẩm</th>
              <th>Giá</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {deletedProducts.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.price?.toLocaleString('vi-VN')} ₫</td>
                <td>{p.deleted ? 'Đã xóa' : 'Hoạt động'}</td>
                <td>
                  <button
                    onClick={() => handleRestore(p.id)}
                    style={{ marginRight: '8px', backgroundColor: '#4caf50', color: 'white', border: 'none', padding: '6px 10px', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    ♻️ Khôi phục
                  </button>
                  <button
                    onClick={() => handleDeleteForever(p.id)}
                    style={{ backgroundColor: '#e53935', color: 'white', border: 'none', padding: '6px 10px', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    ❌ Xóa vĩnh viễn
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button
        onClick={() => navigate('/admin/products')}
        style={{ marginTop: '16px', padding: '8px 12px', borderRadius: '6px', backgroundColor: '#1976d2', color: 'white', border: 'none', cursor: 'pointer' }}
      >
        ⬅️ Quay lại danh sách
      </button>
    </div>
  );
}

export default TrashProductPage;
