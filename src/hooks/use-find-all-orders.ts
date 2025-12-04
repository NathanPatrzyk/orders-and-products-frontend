import { useQuery } from '@tanstack/react-query';
import API from '../services/api';
import type { OrderResponse } from '../dtos/orders.dto';

interface PaginatedResponse {
  data: OrderResponse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const ORDERS_QUERY_KEY = 'orders';

export const useFindAllOrders = (page: number = 1, limit: number = 10) => {
  const query = useQuery<PaginatedResponse, Error>({
    queryKey: [ORDERS_QUERY_KEY, page, limit],
    queryFn: async () => {
      try {
        const response = await API.get<OrderResponse[]>('/orders', {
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
    orders: query.data?.data || [],
    total: query.data?.total || 0,
    totalPages: query.data?.totalPages || 0,
    page,
    limit,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
};
