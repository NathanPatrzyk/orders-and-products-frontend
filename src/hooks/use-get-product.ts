import { useQuery } from '@tanstack/react-query';
import API from '../services/api';
import type { ProductResponse } from '../dtos/products.dto';

export const useGetProduct = (id: number) => {
  const query = useQuery<ProductResponse, Error>({
    queryKey: ['product', id],
    queryFn: async () => {
      const response = await API.get<ProductResponse>(`/products/${id}`);
      return response.data;
    },
    enabled: !!id,
  });

  return {
    product: query.data,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
};
