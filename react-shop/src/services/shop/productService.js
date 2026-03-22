import api from '../../api/axiosConfig'; // Đảm bảo đường dẫn này đúng

const PRODUCT_API_URL = '/products';

export const productService = {
  // GET all products
  getAll: async () => {
    try {
      const response = await api.get(PRODUCT_API_URL);
      return response.data;
    } catch (error) {
      console.error("Error fetching products:", error);
      throw error;
    }
  },

  // GET product by ID
  getById: async (id) => {
    try {
      const response = await api.get(`${PRODUCT_API_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching product with ID ${id}:`, error);
      throw error;
    }
  },

  // POST create new product (Chủ yếu dùng cho Admin)
  create: async (productData) => {
    try {
      const response = await api.post(PRODUCT_API_URL, productData);
      return response.data;
    } catch (error) {
      console.error("Error creating product:", error);
      throw error;
    }
  },

  // PUT update existing product (Chủ yếu dùng cho Admin)
  update: async (id, productData) => {
    try {
      const response = await api.put(`${PRODUCT_API_URL}/${id}`, productData);
      return response.data;
    } catch (error) {
      console.error(`Error updating product with ID ${id}:`, error);
      throw error;
    }
  },

  // DELETE product by ID (Chủ yếu dùng cho Admin)
  remove: async (id) => {
    try {
      const response = await api.delete(`${PRODUCT_API_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting product with ID ${id}:`, error);
      throw error;
    }
  },

  // GET - Tìm sản phẩm theo tên 
  searchByName: async (keyword) => {
    try {
      const response = await api.get(`${PRODUCT_API_URL}/search?keyword=${encodeURIComponent(keyword)}`);
      return response.data;
    } catch (error) {
      console.error(`Error searching products by keyword "${keyword}":`, error);
      throw error;
    }
  },

  // GET - Lọc sản phẩm theo khoảng giá
  filterByPriceRange: async (minPrice, maxPrice) => {
    try {
      // API của bạn cần hỗ trợ endpoint này
      const response = await api.get(`${PRODUCT_API_URL}/filter?minPrice=${minPrice}&maxPrice=${maxPrice}`);
      return response.data;
    } catch (error) {
      console.error(`Error filtering products by price range ${minPrice}-${maxPrice}:`, error);
      throw error;
    }
  },

  // GET - Lấy sản phẩm theo Category ID
  getByCategory: async (categoryId) => {
    try {
      // API của bạn cần hỗ trợ endpoint này
      const response = await api.get(`${PRODUCT_API_URL}/category/${categoryId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching products by category ID ${categoryId}:`, error);
      throw error;
    }
  },
};