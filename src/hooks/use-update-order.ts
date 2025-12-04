import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import API from '../services/api';
import type { OrderResponse } from '../dtos/orders.dto';

export const useUpdateOrder = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation<OrderResponse, Error, { id: number; data: any }>(
    {
      mutationFn: async ({ id, data }) => {
        const response = await API.patch<OrderResponse>(`/orders/${id}`, data);
        return response.data;
      },

      onSuccess: (data) => {
        toast.success(`Pedido #${data.id} atualizado!`, {
          description: `Email: ${data.clientEmail}`,
          duration: 3000,
        });

        queryClient.invalidateQueries({ queryKey: ['order', data.id] });
        queryClient.invalidateQueries({ queryKey: ['orders'] });
      },

      onError: (error) => {
        const errorMessage =
          error instanceof Error
            ? error.message
            : 'Falha desconhecida na atualização do pedido.';

        toast.error('Erro ao atualizar pedido', {
          description: errorMessage,
          duration: 5000,
        });
      },
    },
  );

  return {
    isLoading: mutation.isPending,
    updateOrder: mutation.mutateAsync,
    ...mutation,
  };
};
