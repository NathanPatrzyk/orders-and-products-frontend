import { useQuery } from '@tanstack/react-query';
import API from '../services/api';
import type { ProductResponse } from '../dtos/products.dto';

interface PaginatedResponse {
  data: ProductResponse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const PRODUCTS_QUERY_KEY = 'products';

export const useFindAllProducts = (page: number = 1, limit: number = 10) => {
  const query = useQuery<PaginatedResponse, Error>({
    queryKey: [PRODUCTS_QUERY_KEY, page, limit],
    queryFn: async () => {
      try {
        const response = await API.get<ProductResponse[]>('/products', {
          params: {
            skip: (page - 1) * limit,
            take: limit,
          },
        });

        const data = Array.isArray(response.data) ? response.data : [];

        return {
          data,
          total: data.length,
          page,
          limit,
          totalPages: Math.ceil(data.length / limit),
        };
      } catch (error) {
        throw error;
      }
    },
    staleTime: 5 * 60 * 1000,
  });

  return {
    products: query.data?.data || [],
    total: query.data?.total || 0,
    totalPages: query.data?.totalPages || 0,
    page,
    limit,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
};
