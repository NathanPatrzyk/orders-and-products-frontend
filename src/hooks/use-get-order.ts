import { useQuery } from '@tanstack/react-query';
import API from '../services/api';
import type { OrderResponse } from '../dtos/orders.dto';

export const useGetOrder = (id: number) => {
  const query = useQuery<OrderResponse, Error>({
    queryKey: ['order', id],
    queryFn: async () => {
      const response = await API.get<OrderResponse>(`/orders/${id}`);
      return response.data;
    },
    enabled: !!id,
  });

  return {
    order: query.data,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
};
