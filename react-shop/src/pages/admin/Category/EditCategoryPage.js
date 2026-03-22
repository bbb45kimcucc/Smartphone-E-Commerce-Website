import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { categoryService } from '../../../services/categoryService';
import CategoryForm from '../../../components/admin/Category/CategoryForm';

function EditCategoryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [category, setCategory] = useState(null);
  // ⭐ State mới để lưu danh sách categories làm tùy chọn cha
  const [parentCategories, setParentCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryData = async () => { // Đổi tên hàm
      try {
        // 1. Tải chi tiết danh mục đang sửa
        const categoryData = await categoryService.getById(id);
        setCategory(categoryData);

        // 2. Tải danh sách các danh mục khác làm tùy chọn cha
        const allCategories = await categoryService.getAll();
        setParentCategories(allCategories);

      } catch (err) {
        console.error('Lỗi khi tải dữ liệu danh mục:', err);
        alert('Không thể tải dữ liệu cần chỉnh sửa.');
      } finally {
        setLoading(false);
      }
    };
    fetchCategoryData();
  }, [id]);

  const handleSubmit = async (formData) => {
    // ... (Giữ nguyên logic handleSubmit) ...
    try {
      await categoryService.update(id, formData);
      alert('Cập nhật danh mục thành công!');
      navigate('/admin/categories');
    } catch (err) {
      console.error('Lỗi khi cập nhật danh mục:', err);
      alert(`Có lỗi xảy ra khi cập nhật danh mục: ${err.response?.data?.message || err.message}`);
    }
  };

  const handleCancel = () => {
    navigate('/admin/categories');
  };

  if (loading) return <p>Đang tải dữ liệu danh mục...</p>;

  return (
    <CategoryForm
      initialData={category}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
      // ⭐ TRUYỀN DANH SÁCH CHA
      parentCategories={parentCategories}
    />
  );
}

export default EditCategoryPage;