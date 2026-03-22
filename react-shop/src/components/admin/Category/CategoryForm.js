// src/components/admin/Category/CategoryForm.js (hoặc đường dẫn tương ứng)
import React, { useState, useEffect } from 'react';

// Bổ sung prop parentCategories
function CategoryForm({ initialData = null, parentCategories = [], onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    // ⭐ THÊM parentId
    parentId: null,
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        // Đảm bảo lấy parentId từ initialData
        name: initialData.name || '',
        description: initialData.description || '',
        parentId: initialData.parentId || null,
      });
    } else {
      setFormData({
        name: '',
        description: '',
        parentId: null,
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Xử lý giá trị số/null cho parentId
    const processedValue = name === 'parentId' && value !== '' ? parseInt(value, 10) : (value === '' ? null : value);

    setFormData((prev) => ({ ...prev, [name]: processedValue }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    // ... (Giữ nguyên logic validate) ...
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Tên danh mục không được để trống';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  // --- Inline Styles (Giữ nguyên) ---
  const formStyle = { /* ... */ };
  const inputGroupStyle = { /* ... */ };
  const labelStyle = { /* ... */ };
  const inputStyle = { /* ... */ };
  const buttonGroupStyle = { /* ... */ };
  const submitButtonStyle = { /* ... */ };
  const cancelButtonStyle = { /* ... */ };
  const errorStyle = { /* ... */ };

  // ⭐ Hàm làm phẳng danh mục để dùng trong select box (chỉ hiển thị tên)
  const flattenCategories = (categories, level = 0, prefix = "") => {
    let options = [];
    categories.forEach(cat => {
      const currentPrefix = level > 0 ? prefix + "-- " : "";
      options.push({
        id: cat.id,
        name: currentPrefix + cat.name
      });
      // Chỉ lồng cấp 2, không cần đệ quy sâu hơn nếu backend chỉ trả về 2 cấp
      if (cat.children && cat.children.length > 0) {
        options.push(...flattenCategories(cat.children, level + 1, prefix));
      }
    });
    return options;
  };

  const flatCategoryOptions = flattenCategories(parentCategories);


  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h3>{initialData ? 'Sửa danh mục' : 'Thêm danh mục mới'}</h3>

      {/* INPUT: Tên danh mục (Giữ nguyên) */}
      <div style={inputGroupStyle}>
        <label htmlFor="name" style={labelStyle}>Tên danh mục:</label>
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

      {/* ⭐ SELECT: Danh mục cha (Thêm mới) ⭐ */}
      <div style={inputGroupStyle}>
        <label htmlFor="parentId" style={labelStyle}>Danh mục cha (Tùy chọn):</label>
        <select
          id="parentId"
          name="parentId"
          value={formData.parentId === null ? '' : formData.parentId}
          onChange={handleChange}
          style={inputStyle}
        >
          <option value="">-- Chọn danh mục cha (Cấp 1) --</option>
          {/* Lặp qua danh sách đã làm phẳng */}
          {flatCategoryOptions.map((cat) => (
            // Loại trừ chính danh mục đang sửa khỏi danh sách cha
            initialData?.id !== cat.id && (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            )
          ))}
        </select>
      </div>

      {/* INPUT: Mô tả (Giữ nguyên) */}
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

export default CategoryForm;