import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import categoryService from '../../../services/categoryService';

function CategoryListPage() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            // API getAll() bây giờ trả về danh sách danh mục gốc có lồng danh mục con
            const data = await categoryService.getAll();
            setCategories(data);
        } catch (error) {
            console.error('Lỗi khi lấy danh sách danh mục:', error);
        }
    };

    const handleDelete = async (categoryId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa danh mục này? Nó sẽ xóa cả các danh mục con và quan hệ sản phẩm!')) {
            try {
                await categoryService.remove(categoryId);
                alert('Danh mục đã được xóa thành công!');
                fetchCategories(); // Cập nhật lại danh sách
            } catch (error) {
                console.error('Lỗi khi xóa danh mục:', error);
                alert('Có lỗi xảy ra khi xóa danh mục. Vui lòng kiểm tra console.');
            }
        }
    };

    // Hàm đệ quy để render danh mục và danh mục con
    const renderCategoryRow = (category, level = 0) => {
        // Tạo indent (lề) dựa trên cấp độ
        const indentStyle = { paddingLeft: `${level * 20}px`, fontWeight: level === 0 ? 'bold' : 'normal' };
        
        const rows = [];

        // Hàng của danh mục hiện tại
        rows.push(
            <tr key={category.id}>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{category.id}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                    <span style={indentStyle}>{category.name}</span>
                </td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                    {category.parentName || (category.parentId === null ? 'ROOT' : 'Không có')}
                </td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                    <Link
                        to={`/admin/categories/edit/${category.id}`}
                        style={{ marginRight: '10px', color: '#007bff', textDecoration: 'none' }}
                    >
                        Sửa
                    </Link>
                    <button
                        onClick={() => handleDelete(category.id)}
                        style={{
                            padding: '5px 10px',
                            backgroundColor: '#dc3545',
                            color: 'white',
                            border: 'none',
                            borderRadius: '3px',
                            cursor: 'pointer'
                        }}
                    >
                        Xóa
                    </button>
                </td>
            </tr>
        );

        // Render đệ quy các danh mục con
        if (category.children && category.children.length > 0) {
            category.children.forEach(child => {
                // Chỉ hiển thị 2 cấp, không cần đệ quy sâu (level + 1)
                rows.push(...renderCategoryRow(child, level + 1)); 
            });
        }
        
        return rows;
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Quản lý Danh mục</h2>
            <Link to="/admin/categories/add">
                <button
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        marginBottom: '20px'
                    }}
                >
                    Thêm danh mục mới
                </button>
            </Link>

            {categories.length > 0 ? (
                <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
                    <thead>
                        <tr>
                            <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left', width: '5%' }}>ID</th>
                            <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left', width: '30%' }}>Tên danh mục</th>
                            <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left', width: '20%' }}>Danh mục Cha</th> {/* Cột mới */}
                            <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left', width: '15%' }}>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Lặp qua danh sách gốc và gọi hàm render đệ quy */}
                        {categories.flatMap(category => renderCategoryRow(category, 0))}
                    </tbody>
                </table>
            ) : (
                <p>Không có danh mục nào.</p>
            )}
        </div>
    );
}

export default CategoryListPage;