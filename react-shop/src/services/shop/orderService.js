import axios from "axios";

const API_URL = "/orders";

export const orderService = {
  getMyOrders: (token) =>
    axios.get(`${API_URL}/my`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }),
};
