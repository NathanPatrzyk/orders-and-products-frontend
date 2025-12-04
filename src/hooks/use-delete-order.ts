import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import API from '../services/api';

export const useDeleteOrder = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation<{ id: number }, Error, number>({
    mutationFn: async (id) => {
      await API.delete(`/orders/${id}`);
      return { id };
    },
    onSuccess: ({ id }) => {
      toast.success(`Pedido #${id} deletado!`);
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
    onError: (error) => {
      toast.error('Erro ao deletar pedido', {
        description: error.message,
      });
    },
  });

  return {
    isLoading: mutation.isPending,
    deleteOrder: mutation.mutateAsync,
    ...mutation,
  };
};
