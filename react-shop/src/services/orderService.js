// src/services/orderService.js
import api from '../api/axiosConfig';

const ORDER_API_URL = '/orders';

export const orderService = {
  // GET all orders (có token)
  getAll: async (token, params = {}) => {
    try {
      const response = await api.get(ORDER_API_URL, {
        params,
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching orders:", error);
      throw error;
    }
  },
getMyOrders: async (token) => { // chỉ cần token
  try {
    const response = await api.get(`${ORDER_API_URL}/my`, {
      headers: {
        Authorization: `Bearer ${token}` // token phải hợp lệ
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching my orders:", error);
    throw error;
  }
},
  // GET order by ID
  getById: async (id, token) => {
    try {
      const response = await api.get(`${ORDER_API_URL}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching order with ID ${id}:`, error);
      throw error;
    }
  },

  // PUT update order
  update: async (id, orderData, token) => {
    try {
      const response = await api.put(`${ORDER_API_URL}/${id}`, orderData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      console.error(`Error updating order with ID ${id}:`, error);
      throw error;
    }
  }
};
