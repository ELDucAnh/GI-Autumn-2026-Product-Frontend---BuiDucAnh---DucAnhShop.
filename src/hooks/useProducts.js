import { useState, useEffect } from 'react';
import { productApi } from '../api/productApi';

export const useProducts = (queryParams) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1
  });

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        // Convert URLSearchParams or object to plain object for Axios
        const params = {};
        if (queryParams instanceof URLSearchParams) {
          queryParams.forEach((value, key) => {
            if (value) params[key] = value;
          });
        } else {
          Object.assign(params, queryParams);
        }

        // Ensure page and limit are set
        if (!params.page) params.page = 1;
        if (!params.limit) params.limit = 12;

        if (params.search) {
          // Mock Client-Side Search
          const allProducts = await productApi.getAllProducts();
          let filtered = Array.isArray(allProducts) ? allProducts : (allProducts?.data ? [allProducts.data] : []);
          
          if (!Array.isArray(filtered)) filtered = [];

          if (params.category) {
            filtered = filtered.filter(p => p.category === params.category);
          }
          if (params.tag) {
            filtered = filtered.filter(p => p.tags.map(t => t.toLowerCase()).includes(params.tag.toLowerCase()));
          }
          
          const searchTerm = params.search.toLowerCase();
          filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchTerm) || 
            p.category.toLowerCase().includes(searchTerm)
          );

          const total = filtered.length;
          const totalPages = Math.max(1, Math.ceil(total / params.limit));
          // If page is out of bounds, reset to 1
          const currentPage = params.page > totalPages ? 1 : params.page;
          const startIndex = (currentPage - 1) * params.limit;
          const paginatedItems = filtered.slice(startIndex, startIndex + params.limit);

          if (isMounted) {
            setProducts(paginatedItems);
            setPagination({
              page: currentPage,
              limit: params.limit,
              total: total,
              totalPages: totalPages
            });
          }
        } else {
          // Regular Mockoon Route Match
          const response = await productApi.getProducts(params);

          if (isMounted) {
            setProducts(response.items || response.data?.products || []);
            setPagination({
              page: Number(response.page || response.data?.page || 1),
              limit: Number(response.limit || response.data?.limit || 12),
              total: Number(response.total || response.data?.total || 0),
              totalPages: Number(response.totalPages || response.data?.totalPages || 1)
            });
          }
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Lỗi khi tải dữ liệu sản phẩm');
          setProducts([]);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, [queryParams]); // re-fetch when queryParams change

  return { products, pagination, loading, error };
};
