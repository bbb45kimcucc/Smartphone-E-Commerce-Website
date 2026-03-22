// src/pages/admin/Product/EditProductPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productService } from '../../../services/productService';
import ProductForm from '../../../components/admin/Product/ProductForm';

function EditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch product theo ID
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await productService.getById(id);
        setProduct(res);
      } catch (err) {
        console.error('Lỗi khi tải thông tin sản phẩm:', err);
        setError('Không thể tải thông tin sản phẩm. Vui lòng kiểm tra ID.');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  // Xử lý submit form
  const handleSubmit = async (formData) => { // nhận FormData từ ProductForm
    try {
      await productService.update(id, formData); // gọi API update
      alert('Sản phẩm đã được cập nhật thành công!');
      navigate('/admin/products'); // chuyển về danh sách
    } catch (err) {
      console.error('Lỗi khi cập nhật sản phẩm:', err);
      alert('Lỗi khi cập nhật sản phẩm: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleCancel = () => navigate('/admin/products');

  if (loading) return <p style={{ textAlign: 'center', marginTop: '20px' }}>Đang tải thông tin sản phẩm...</p>;
  if (error) return <p style={{ textAlign: 'center', marginTop: '20px', color: 'red' }}>{error}</p>;
  if (!product) return <p style={{ textAlign: 'center', marginTop: '20px' }}>Không tìm thấy sản phẩm.</p>;

  return (
    <ProductForm
      initialData={product}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
    />
  );
}

export default EditProductPage;
