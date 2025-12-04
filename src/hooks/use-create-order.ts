import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { createOrder } from '../services/orders.service';
import type { CreateOrderDto, OrderResponse } from '../dtos/orders.dto';

type MutationContext = {
  loadingToastId: string | number;
};

const ORDER_QUERY_KEY = ['orders'];

export const useCreateOrder = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation<
    OrderResponse,
    Error,
    CreateOrderDto,
    MutationContext
  >({
    mutationFn: createOrder,

    onMutate: () => {
      const loadingToastId = toast.loading('Criando novo pedido...', {
        duration: Infinity,
      });
      return { loadingToastId };
    },

    onSuccess: (data, _, context) => {
      toast.success(`Pedido #${data.id} criado!`, {
        id: context.loadingToastId,
        description: 'O pedido foi registrado com sucesso.',
        duration: 3000,
      });

      queryClient.invalidateQueries({ queryKey: ORDER_QUERY_KEY });
    },

    onError: (error, _, context) => {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Falha desconhecida na submissão do pedido.';

      toast.error('Erro ao criar pedido', {
        id: context?.loadingToastId,
        description: errorMessage,
        duration: 5000,
      });
    },
  });

  return {
    isLoading: mutation.isPending,
    submitOrder: mutation.mutateAsync,
    ...mutation,
  };
};
