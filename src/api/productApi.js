import { apiClient } from './client';

export const productApi = {
  getProducts: async (params = {}) => {
    const response = await apiClient.get('/product', { params });
    return response.data;
  },

  getProductById: async (id) => {
    const response = await apiClient.get(`/product/${id}`);
    return response.data;
  },

  getAllProducts: async () => {
    const response = await apiClient.get('/product/all');
    return response.data;
  }
};
