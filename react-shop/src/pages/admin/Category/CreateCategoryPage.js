import React, { useEffect, useState } from 'react'; // 💡 Thêm import React, useEffect, useState
import { useNavigate } from 'react-router-dom';
import { categoryService } from '../../../services/categoryService';
import CategoryForm from '../../../components/admin/Category/CategoryForm';

function CreateCategoryPage() {
  const navigate = useNavigate();
  // ⭐ State mới để lưu danh sách categories làm tùy chọn cha
  const [parentCategories, setParentCategories] = useState([]);

  useEffect(() => {
    // Tải danh sách danh mục để điền vào select box
    const fetchParentCategories = async () => {
      try {
        const data = await categoryService.getAll();
        setParentCategories(data);
      } catch (err) {
        console.error('Lỗi khi tải danh mục cha:', err);
      }
    };
    fetchParentCategories();
  }, []);


  const handleSubmit = async (formData) => {
    try {
      await categoryService.create(formData);
      alert('Thêm danh mục thành công!');
      navigate('/admin/categories'); // Quay lại danh sách danh mục
    } catch (err) {
      console.error('Lỗi khi thêm danh mục:', err);
      alert(`Có lỗi xảy ra khi thêm danh mục: ${err.response?.data?.message || err.message}`);
    }
  };

  const handleCancel = () => {
    navigate('/admin/categories');
  };

  return (
    <CategoryForm
      onSubmit={handleSubmit}
      onCancel={handleCancel}
      // ⭐ TRUYỀN DANH SÁCH CHA
      parentCategories={parentCategories}
    />
  );
}

export default CreateCategoryPage;