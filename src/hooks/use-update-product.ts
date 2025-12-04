import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import API from '../services/api';
import type { ProductResponse } from '../dtos/products.dto';

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation<
    ProductResponse,
    Error,
    { id: number; data: any }
  >({
    mutationFn: async ({ id, data }) => {
      const response = await API.patch<ProductResponse>(
        `/products/${id}`,
        data,
      );
      return response.data;
    },

    onSuccess: (data) => {
      toast.success(`Produto "${data.name}" atualizado!`, {
        description: `ID: #${data.id}`,
        duration: 3000,
      });

      queryClient.invalidateQueries({ queryKey: ['product', data.id] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },

    onError: (error) => {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Falha desconhecida na atualização do produto.';

      toast.error('Erro ao atualizar produto', {
        description: errorMessage,
        duration: 5000,
      });
    },
  });

  return {
    isLoading: mutation.isPending,
    updateProduct: mutation.mutateAsync,
    ...mutation,
  };
};
