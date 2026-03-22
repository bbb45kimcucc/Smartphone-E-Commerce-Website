// src/components/admin/Brand/BrandForm.js
import React, { useState, useEffect } from 'react';

function BrandForm({ initialData = null, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Thiết lập dữ liệu ban đầu khi ở chế độ Sửa
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        description: initialData.description || '',
      });
    } else {
      // Thiết lập lại khi ở chế độ Thêm mới
      setFormData({
        name: '',
        description: '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Tên thương hiệu không được để trống';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  // *Sử dụng các style inline tương tự CategoryForm để giữ tính nhất quán*
  const formStyle = { padding: '20px', border: '1px solid #ddd', borderRadius: '8px', maxWidth: '500px', margin: '20px auto', backgroundColor: '#f9f9f9' };
  const inputGroupStyle = { marginBottom: '15px' };
  const labelStyle = { display: 'block', marginBottom: '5px', fontWeight: 'bold' };
  const inputStyle = { width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '1em' };
  const buttonGroupStyle = { display: 'flex', gap: '10px', marginTop: '20px' };
  const submitButtonStyle = { backgroundColor: '#007bff', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1em' };
  const cancelButtonStyle = { backgroundColor: '#6c757d', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1em' };
  const errorStyle = { color: 'red', fontSize: '0.9em', marginTop: '5px' };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h3>{initialData ? 'Sửa thông tin Thương hiệu' : 'Thêm Thương hiệu mới'}</h3>
      <div style={inputGroupStyle}>
        <label htmlFor="name" style={labelStyle}>Tên thương hiệu:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          style={inputStyle}
        />
        {errors.name && <p style={errorStyle}>{errors.name}</p>}
      </div>
      <div style={inputGroupStyle}>
        <label htmlFor="description" style={labelStyle}>Mô tả:</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          style={inputStyle}
          rows="4"
        ></textarea>
      </div>
      <div style={buttonGroupStyle}>
        <button type="submit" style={submitButtonStyle}>
          {initialData ? 'Cập nhật' : 'Thêm'}
        </button>
        <button type="button" onClick={onCancel} style={cancelButtonStyle}>
          Hủy
        </button>
      </div>
    </form>
  );
}

export default BrandForm;