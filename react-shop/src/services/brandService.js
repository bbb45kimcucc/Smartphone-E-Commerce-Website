// src/services/brandService.js
import api from '../api/axiosConfig';

const BRAND_API_URL = '/brands'; // Ví dụ: 'http://localhost:5000/api/brands'

export const brandService = {
  // GET all brands
  getAll: async () => {
    try {
      const response = await api.get(BRAND_API_URL);
      return response.data;
    } catch (error) {
      console.error("Error fetching brands:", error);
      throw error;
    }
  },

  // GET brand by ID
  getById: async (id) => {
    try {
      const response = await api.get(`${BRAND_API_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching brand with ID ${id}:`, error);
      throw error;
    }
  },

  // POST create new brand
  create: async (brandData) => {
    try {
      const response = await api.post(BRAND_API_URL, brandData);
      return response.data;
    } catch (error) {
      console.error("Error creating brand:", error);
      throw error;
    }
  },

  // PUT update existing brand
  update: async (id, brandData) => {
    try {
      const response = await api.put(`${BRAND_API_URL}/${id}`, brandData);
      return response.data;
    } catch (error) {
      console.error(`Error updating brand with ID ${id}:`, error);
      throw error;
    }
  },

  // DELETE brand by ID
  remove: async (id) => {
    try {
      const response = await api.delete(`${BRAND_API_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting brand with ID ${id}:`, error);
      throw error;
    }
  },

  // GET - Tìm thương hiệu theo tên (ví dụ truy vấn 1)
  searchByName: async (name) => {
    try {
      const response = await api.get(`${BRAND_API_URL}/search?name=${name}`);
      return response.data;
    } catch (error) {
      console.error(`Error searching brands by name "${name}":`, error);
      throw error;
    }
  },
};

export default brandService;