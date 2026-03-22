// src/pages/admin/Product/CreateProductPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom'; // <-- Đảm bảo bạn đã import useNavigate
import { productService } from '../../../services/productService';
import ProductForm from '../../../components/admin/Product/ProductForm';

function CreateProductPage() {
  const navigate = useNavigate(); // <-- Khởi tạo hook useNavigate

  const handleSubmit = async (formData) => {
    try {
      const created = await productService.create(formData);
      console.log("Sản phẩm đã được thêm thành công!", created);
      alert('Sản phẩm đã được thêm thành công!');
      
      // ✅ ĐÂY LÀ DÒNG SẼ CHUYỂN HƯỚNG BẠN VỀ TRANG DANH SÁCH SẢN PHẨM
      navigate('/admin/products'); 

    } catch (err) {
      console.error('Lỗi khi thêm sản phẩm:', err);
      alert(`Có lỗi xảy ra khi thêm sản phẩm: ${err.response?.data?.message || err.message || err}`);
      if (err.response && err.response.data) {
        console.error("Chi tiết lỗi từ server:", err.response.data);
      }
    }
  };

  const handleCancel = () => {
    navigate('/admin/products'); // Cũng chuyển hướng về trang danh sách sản phẩm khi nhấn Hủy
  };

  return (
    <ProductForm onSubmit={handleSubmit} onCancel={handleCancel} />
  );
}

export default CreateProductPage;