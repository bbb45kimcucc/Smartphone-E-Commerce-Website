// src/services/cartService.js

import api from "../../api/axiosConfig";

const CART_API_URL = '/cart_items';

const cartService = {
  // Lấy giỏ hàng theo cartId hoặc userId
  getCart: async (cartIdOrUserId) => {
    try {
      if (!cartIdOrUserId) {
        // nếu không có id, fallback localStorage
        const raw = localStorage.getItem('cart');
        return raw ? JSON.parse(raw) : [];
      }
      const resp = await api.get(`${CART_API_URL}/get/${cartIdOrUserId}`);
      return resp.data;
    } catch (e) {
      console.error("Error fetching cart:", e);
      const raw = localStorage.getItem('cart');
      return raw ? JSON.parse(raw) : [];
    }
  },

  saveCartLocal: (items) => {
    localStorage.setItem('cart', JSON.stringify(items));
  },

  addItemLocal: (item) => {
    const raw = localStorage.getItem('cart');
    const list = raw ? JSON.parse(raw) : [];
    const idx = list.findIndex(i => i.id === item.id);
    if (idx >= 0) list[idx].qty += item.qty || 1;
    else list.push({...item, qty: item.qty || 1});
    localStorage.setItem('cart', JSON.stringify(list));
    return list;
  },

  removeItemLocal: (id) => {
    const raw = localStorage.getItem('cart');
    const list = raw ? JSON.parse(raw) : [];
    const newList = list.filter(i => i.id !== id);
    localStorage.setItem('cart', JSON.stringify(newList));
    return newList;
  },

  updateQtyLocal: (id, qty) => {
    const raw = localStorage.getItem('cart');
    const list = raw ? JSON.parse(raw) : [];
    const idx = list.findIndex(i => i.id === id);
    if (idx >= 0) {
      list[idx].qty = qty;
      if (list[idx].qty <= 0) list.splice(idx, 1);
    }
    localStorage.setItem('cart', JSON.stringify(list));
    return list;
  },
};

export default cartService;
