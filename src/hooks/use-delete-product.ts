import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import API from '../services/api';

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation<{ id: number }, Error, number>({
    mutationFn: async (id) => {
      await API.delete(`/products/${id}`);
      return { id };
    },
    onSuccess: ({ id }) => {
      toast.success(`Produto #${id} deletado!`);
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
    onError: (error) => {
      toast.error('Erro ao deletar produto', {
        description: error.message,
      });
    },
  });

  return {
    isLoading: mutation.isPending,
    deleteProduct: mutation.mutateAsync,
    ...mutation,
  };
};
