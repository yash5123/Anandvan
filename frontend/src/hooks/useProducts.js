import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

export const useProducts = ({ category = 'All', search = '', featured = false } = {}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      if (featured) {
        const { data } = await api.get('/products/featured');
        if (data.success) {
          setProducts(data.data);
        }
        return;
      }

      const params = new URLSearchParams();
      if (category && category !== 'All') params.set('category', category);
      if (search && search.trim()) params.set('search', search.trim());
      params.set('limit', '50');

      const query = params.toString();
      const { data } = await api.get(query ? `/products?${query}` : '/products');
      if (data.success) {
        setProducts(data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  }, [category, search, featured]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, loading, error, refetch: fetchProducts };
};

export const useProduct = (id) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        setLoading(true);
        setError(null);
        const { data } = await api.get(`/products/${id}`);
        if (data.success) {
          setProduct(data.data);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  return { product, loading, error };
};
