import React, { useState, useEffect } from 'react';
import { productVariantService } from '../../../services/productvariantservice';

function ProductVariantForm({ productId, variantToEdit, onClose, onSubmitSuccess }) {
    const [color, setColor] = useState('');
    const [capacity, setCapacity] = useState('');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState('');
    const [imageFile, setImageFile] = useState(null);
    const [currentImageUrl, setCurrentImageUrl] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formError, setFormError] = useState('');

    const isEditMode = !!variantToEdit;

    // Hàm chuẩn hóa URL ảnh: nếu path tương đối → prepend domain
    const normalizeImageUrl = (url) => {
        if (!url) return '';
        return url.startsWith('http')
            ? url
            : `http://localhost:8080${url}`;
    };

    useEffect(() => {
        if (isEditMode) {
            setColor(variantToEdit.color || '');
            setCapacity(variantToEdit.capacity || '');
            setPrice(variantToEdit.price || '');
            setStock(variantToEdit.stock || '');

            // chuẩn hóa ảnh
            setCurrentImageUrl(normalizeImageUrl(variantToEdit.imageUrl));
        } else {
            setColor('');
            setCapacity('');
            setPrice('');
            setStock('');
            setCurrentImageUrl('');
        }

        setFormError('');
        setImageFile(null); 
    }, [isEditMode, variantToEdit]);


    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError('');
        setIsSubmitting(true);

        const variantData = {
            color: color,
            capacity: capacity,
            price: price === '' ? null : parseFloat(price),
            stock: stock === '' ? null : parseInt(stock),
            imageUrl: currentImageUrl
        };

        console.log("➡️ [STEP 1] DỮ LIỆU GỬI LÊN BAN ĐẦU:", variantData);

        try {
            let currentVariantId = isEditMode ? variantToEdit.id : null;

            if (!isEditMode) {
                console.log("📌 TẠO MỚI BIẾN THỂ...");
                const created = await productVariantService.create(productId, variantData);

                console.log("⬅️ [STEP 2] BACKEND TRẢ VỀ SAU KHI TẠO:", created);

                currentVariantId = created.id;
                variantData.imageUrl = normalizeImageUrl(created.imageUrl);
            }

            // xử lý upload ảnh mới (nếu có)
            if (imageFile) {
                console.log("📤 [STEP 3] UPLOAD ẢNH:", imageFile);

                const uploadedUrl = await productVariantService.uploadImage(
                    productId,
                    currentVariantId,
                    imageFile
                );

                console.log("⬅️ [STEP 4] URL ẢNH TRẢ VỀ:", uploadedUrl);

                if (uploadedUrl) {
                    variantData.imageUrl = normalizeImageUrl(uploadedUrl);
                } else {
                    throw new Error("Không thể upload hình ảnh.");
                }
            } else {
                console.log("⚠️ KHÔNG CÓ ẢNH MỚI, DÙNG ẢNH CŨ:", currentImageUrl);
            }

            console.log("➡️ [STEP 5] DỮ LIỆU FINAL GỬI UPDATE:", variantData);

            if (isEditMode) {
                const updated = await productVariantService.update(currentVariantId, variantData);
                console.log("⬅️ [STEP 6] KẾT QUẢ UPDATE:", updated);
            }

            alert(`${isEditMode ? 'Cập nhật' : 'Thêm mới'} biến thể thành công!`);
            onSubmitSuccess();
            onClose();

        } catch (error) {
            console.error("❌ LỖI API:", error);
            const msg = error.response?.data?.message || error.message;
            setFormError(msg);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={formContainerStyle}>
            <h3>{isEditMode ? 'Chỉnh sửa Biến thể' : 'Thêm Biến thể mới'}</h3>
            {formError && <div style={errorStyle}>Lỗi: {formError}</div>}

            <form onSubmit={handleSubmit} style={formStyle}>

                <div style={inputGroupStyle}>
                    <label htmlFor="color">Màu sắc:</label>
                    <input
                        id="color"
                        type="text"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        required
                        style={inputStyle}
                    />
                </div>

                <div style={inputGroupStyle}>
                    <label htmlFor="capacity">Dung lượng:</label>
                    <input
                        id="capacity"
                        type="text"
                        value={capacity}
                        onChange={(e) => setCapacity(e.target.value)}
                        required
                        style={inputStyle}
                        placeholder="Ví dụ: 256GB, 512GB, 1TB"
                    />
                </div>

                <div style={inputGroupStyle}>
                    <label htmlFor="price">Giá:</label>
                    <input
                        id="price"
                        type="number"
                        step="0.01"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                        style={inputStyle}
                    />
                </div>

                <div style={inputGroupStyle}>
                    <label htmlFor="stock">Tồn kho:</label>
                    <input
                        id="stock"
                        type="number"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        required
                        style={inputStyle}
                    />
                </div>

                {/* Upload ảnh */}
                <div style={inputGroupStyle}>
                    <label htmlFor="image">Hình ảnh:</label>
                    <input
                        id="image"
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                            setImageFile(e.target.files[0]);
                        }}
                        style={inputStyle}
                    />

                    {/* Ảnh cũ */}
                    {currentImageUrl && !imageFile && (
                        <div style={{ marginTop: '10px' }}>
                            <small>Ảnh hiện tại:</small>
                            <img
                                src={currentImageUrl}
                                alt="Current Variant"
                                style={thumbStyle}
                            />
                        </div>
                    )}

                    {/* Ảnh mới */}
                    {imageFile && (
                        <div style={{ marginTop: '10px' }}>
                            <small>Ảnh mới:</small>
                            <img
                                src={URL.createObjectURL(imageFile)}
                                alt="New Variant Preview"
                                style={thumbStyle}
                            />
                        </div>
                    )}
                </div>

                <div style={buttonGroupStyle}>
                    <button type="submit" disabled={isSubmitting} style={saveButtonStyle}>
                        {isSubmitting ? 'Đang xử lý...' : isEditMode ? 'Lưu Thay đổi' : 'Thêm Biến thể'}
                    </button>
                    <button type="button" onClick={onClose} style={cancelButtonStyle}>
                        Hủy
                    </button>
                </div>

            </form>
        </div>
    );
}


/* ================== STYLES ================== */

const thumbStyle = {
    width: '55px',
    height: '55px',
    objectFit: 'cover',
    marginLeft: '10px',
    borderRadius: '6px',
    border: '1px solid #ccc'
};

const formContainerStyle = {
    padding: '20px',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    marginBottom: '30px',
};

const formStyle = {
    display: 'grid',
    gap: '15px',
};

const inputGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
};

const inputStyle = {
    padding: '10px',
    borderRadius: '4px',
    border: '1px solid #ddd',
};

const buttonGroupStyle = {
    display: 'flex',
    gap: '10px',
    marginTop: '20px',
};

const baseButtonStyle = {
    padding: '10px 15px',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1em',
    transition: 'background-color 0.2s',
};

const saveButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: '#007bff',
    color: 'white',
};

const cancelButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: '#6c757d',
    color: 'white',
};

const errorStyle = {
    color: '#dc3545',
    backgroundColor: '#f8d7da',
    padding: '10px',
    borderRadius: '5px',
    marginBottom: '15px',
    border: '1px solid #f5c6cb',
};

export default ProductVariantForm;
