import api from './api';

export const productService = {
  getAll: async (page = 0, size = 5) => {
    const response = await api.get('/Products', {
      params: { page, size },
    });
    // Backend'den gelen response formatı: { totalProductCount, products }
    // C# default olarak camelCase kullanabilir veya PascalCase
    const data = response.data;
    return {
      totalProductCount: data.totalProductCount || data.TotalProductCount || 0,
      products: data.products || data.Products || [],
    };
  },

  getById: async (id) => {
    const response = await api.get(`/Products/${id}`);
    return response.data;
  },

  create: async (productData) => {
    const response = await api.post('/Products', {
      name: productData.name,
      stock: productData.stock,
      price: productData.price,
    });
    return response.data;
  },

  update: async (productData) => {
    const response = await api.put('/Products', {
      id: productData.id,
      name: productData.name,
      stock: productData.stock,
      price: productData.price,
    });
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/Products/${id}`);
    return response.data;
  },
};
