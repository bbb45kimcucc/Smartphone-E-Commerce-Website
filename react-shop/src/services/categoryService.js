// src/services/categoryService.js
import myConfiguredApi from '../api/axiosConfig';

const CATEGORY_API_URL = '/categories'; // Ví dụ: http://localhost:5000/api/categories

export const categoryService = {
  // GET all categories
  getAll: async () => {
    try {
      const response = await myConfiguredApi.get(CATEGORY_API_URL);
      return response.data;
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw error;
    }
  },

  // GET category by ID
  getById: async (id) => {
    try {
      const response = await myConfiguredApi.get(`${CATEGORY_API_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching category with ID ${id}:`, error);
      throw error;
    }
  },

  // POST create new category
  create: async (categoryData) => {
    try {
      const response = await myConfiguredApi.post(CATEGORY_API_URL, categoryData);
      return response.data;
    } catch (error) {
      console.error("Error creating category:", error);
      throw error;
    }
  },

  // PUT update existing category
  update: async (id, categoryData) => {
    try {
      const response = await myConfiguredApi.put(`${CATEGORY_API_URL}/${id}`, categoryData);
      return response.data;
    } catch (error) {
      console.error(`Error updating category with ID ${id}:`, error);
      throw error;
    }
  },

  // DELETE category by ID
  remove: async (id) => {
    try {
      const response = await myConfiguredApi.delete(`${CATEGORY_API_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting category with ID ${id}:`, error);
      throw error;
    }
  },

  // GET - Tìm danh mục theo tên
  searchByName: async (name) => {
    try {
      const response = await myConfiguredApi.get(`${CATEGORY_API_URL}/search?name=${name}`);
      return response.data;
    } catch (error) {
      console.error(`Error searching categories by name "${name}":`, error);
      throw error;
    }
  },

  // GET - Lọc theo số lượng sản phẩm
  filterByProductCount: async (minProductCount) => {
    try {
      const response = await myConfiguredApi.get(`${CATEGORY_API_URL}/filter?minProductCount=${minProductCount}`);
      return response.data;
    } catch (error) {
      console.error(`Error filtering categories by product count ${minProductCount}:`, error);
      throw error;
    }
  },

  // GET - Lấy danh mục theo trạng thái
  getByStatus: async (status) => {
    try {
      const response = await myConfiguredApi.get(`${CATEGORY_API_URL}/status/${status}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching categories by status ${status}:`, error);
      throw error;
    }
  },

    // GET - Lấy danh mục con
  getSubCategories: async () => {
    try {
      const response = await myConfiguredApi.get(`${CATEGORY_API_URL}/sub`);
      return response.data;
    } catch (error) {
      console.error("Error fetching sub categories:", error);
      throw error;
    }
  },

};

export default categoryService;
