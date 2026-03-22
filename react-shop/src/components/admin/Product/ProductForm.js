import React, { useState, useEffect } from 'react';
import { productService } from '../../../services/productService';
import { categoryService } from '../../../services/categoryService';

function ProductForm({ initialData, onSubmit, onCancel }) {

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    imageUrl: '', // Đây là URL ảnh hiện tại/mới
    categoryId: '',
  });

  const [categories, setCategories] = useState([]);
  const [imageFile, setImageFile] = useState(null); // File ảnh mới được chọn
  const [imagePreview, setImagePreview] = useState(''); // URL xem trước ảnh

  // Lấy danh mục
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoryService.getSubCategories();
        setCategories(Array.isArray(res) ? res : res.data);
      } catch (err) {
        console.error("Lỗi tải danh mục:", err);
      }
    };
    fetchCategories();
  }, []);

  // Load dữ liệu khi sửa sản phẩm
  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        description: initialData.description || '',
        price: initialData.price || '',
        quantity: initialData.quantity || '',
        imageUrl: initialData.imageUrl || '', // Set imageUrl từ dữ liệu ban đầu
        categoryId: initialData.categoryId ? String(initialData.categoryId) : '',
      });
      setImagePreview(initialData.imageUrl || ''); // Set ảnh preview là ảnh cũ
    }
  }, [initialData]);

  // Input thay đổi
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Chọn ảnh
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file); // Lưu file mới được chọn
      setImagePreview(URL.createObjectURL(file)); // Tạo URL object cho preview
    } else {
      setImageFile(null); // Không có file nào được chọn
      setImagePreview(formData.imageUrl || ''); // Quay lại ảnh cũ nếu có
    }
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let finalImageUrl = formData.imageUrl; // Mặc định là ảnh cũ trong formData

      // 1. Nếu có file ảnh mới được chọn, tiến hành tải lên trước
      if (imageFile) {
        console.log("Đang tải ảnh mới lên...");
        const uploadResponse = await productService.uploadImage(imageFile);
        finalImageUrl = uploadResponse.imageUrl; // Lấy URL ảnh mới từ response
        console.log("Ảnh đã tải lên, URL:", finalImageUrl);
      } else if (!formData.imageUrl && initialData && initialData.imageUrl) {
          // Nếu người dùng không chọn ảnh mới VÀ đã xóa ảnh cũ khỏi formData (ví dụ: gõ URL rỗng)
          // Đặt lại thành ảnh cũ ban đầu nếu người dùng không chọn file mới và không xóa URL trong input
          // Hoặc có thể set null nếu bạn muốn người dùng xóa ảnh
          finalImageUrl = initialData.imageUrl;
      }
      
      // 2. Chuẩn bị dữ liệu sản phẩm dưới dạng JSON
      const productData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        price: parseFloat(formData.price) || 0,
        quantity: parseInt(formData.quantity) || 0,
        imageUrl: finalImageUrl, // Sử dụng URL ảnh cuối cùng (mới tải lên hoặc cũ)
        categoryId: formData.categoryId ? parseInt(formData.categoryId) : null,
      };

      console.log("Dữ liệu sản phẩm gửi đi (JSON):", productData);

      // 3. Gọi hàm onSubmit truyền productData (JSON) lên component cha
      if (onSubmit) {
        await onSubmit(productData); // Truyền object JSON lên component cha
      }

    } catch (error) {
      console.error("Lỗi khi gửi form từ ProductForm:", error);
      alert("Có lỗi xảy ra khi cập nhật sản phẩm. Vui lòng kiểm tra console.");
    }
  };


  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>{initialData ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}</h2>

      <form onSubmit={handleSubmit}>

        <div style={{ marginBottom: '15px' }}>
          <label>Tên sản phẩm</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Mô tả</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Giá</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Số lượng</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Danh mục</label>
          <select
            name="categoryId"
            value={formData.categoryId}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px' }}
          >
            <option value="">-- Chọn danh mục --</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Hình ảnh</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              style={{
                width: '120px',
                height: '120px',
                marginTop: '10px',
                objectFit: 'cover',
                borderRadius: '4px'
              }}
            />
          )}
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" style={{ backgroundColor: '#28a745', color: 'white', padding: '10px 20px' }}>
            {initialData ? 'Cập nhật' : 'Thêm'}
          </button>
          <button type="button" onClick={onCancel} style={{ backgroundColor: '#6c757d', color: 'white', padding: '10px 20px' }}>
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;