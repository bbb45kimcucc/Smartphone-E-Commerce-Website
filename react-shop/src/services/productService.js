// src/services/productService.js
import api from '../api/axiosConfig';
import axios from "axios";

const API_URL = "http://localhost:8080/api/products";

export const productService = {

    // Lấy tất cả sản phẩm
    getAll: async () => {
        try {
            const response = await api.get("/products");
            return response.data;
        } catch (error) {
            console.error("Error fetching products:", error);
            throw error;
        }
    },

    // Lấy theo ID
    getById: async (id) => {
        try {
            const response = await api.get(`/products/${id}`);
            return response.data;
        } catch (error) {
            if (error.response?.status === 404) {
                console.warn(`Sản phẩm ID ${id} không tồn tại.`);
                return null;
            }
            console.error("Error:", error.response?.data || error);
            throw error;
        }
    },

    // 🟢 CREATE PRODUCT (không tạo lại FormData – dùng form đã truyền từ ProductForm)
    create: async (formData) => {
        try {
            const res = await api.post("/products", formData);
            return res.data;
        } catch (error) {
            console.error("❌ Error in productService.create:", error.response || error);
            throw error;
        }
    },

    // 🟡 UPDATE PRODUCT
    uploadImage: async (imageFile) => {
        try {
            const formData = new FormData();
            formData.append("image", imageFile); // Tên "image" phải khớp với @RequestParam("image") ở backend

            // Thay đổi URL này cho khớp với endpoint tải ảnh của bạn
            // Nếu bạn dùng endpoint chung như đề xuất trên:
            const res = await api.post("/products/upload-image", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            return res.data; // Server trả về { message: "...", imageUrl: "..." }
        } catch (error) {
            console.error("Error uploading image:", error.response?.data || error);
            throw error;
        }
    },

    // 🚩 Cập nhật hàm update: Bây giờ nó chỉ nhận dữ liệu JSON
    update: async (id, productData) => { // productData bây giờ là một object JSON, không phải FormData
        try {
            const res = await api.put(`/products/${id}`, productData, {
                headers: {
                    "Content-Type": "application/json", // Quan trọng: Đặt Content-Type là JSON
                },
            });
            return res.data;
        } catch (error) {
            console.error("Error updating product:", error.response?.data || error);
            throw error;
        }
    },
    // Xóa sản phẩm
    remove: async (id) => {
        try {
            await api.delete(`/products/${id}`);
            return true;
        } catch (error) {
            console.error("Error deleting:", error.response?.data || error);
            throw error;
        }
    },

    // Thêm biến thể
    addVariant: async (productId, variantDto) => {
        try {
            const response = await api.post(`/products/${productId}/variants`, variantDto);
            return response.data;
        } catch (error) {
            console.error("Variant Error:", error.response?.data || error);
            throw error;
        }
    },
    getByCategoryId: async (id) => {
        try {
            const response = await api.get(`/products/category/${id}`);
            return response.data;
        } catch (error) {
            console.error("Lỗi lấy sản phẩm theo danh mục:", error);
            throw error;
        }
    },

    // Soft Delete
    softDelete: async (id) => {
        const res = await api.put(`/products/${id}/soft-delete`);
        return res.data;
    },

    // Get deleted
    getDeletedProducts: async () => {
        try {
            const res = await api.get(`/products/trash`);
            let data = res.data;

            if (typeof data === "string") {
                try {
                    data = JSON.parse(data);
                } catch {
                    data = [];
                }
            }

            return Array.isArray(data) ? data : [];
        } catch (error) {
            console.error("Error get trash:", error);
            return [];
        }
    },

    // Khôi phục
    restore: async (id) => {
        const res = await api.put(`/products/${id}/restore`);
        return res.data;
    },

    // Xóa vĩnh viễn
    deleteForever: async (id) => {
        const res = await api.delete(`/products/${id}/force-delete`);
        return res.data;
    },
};
