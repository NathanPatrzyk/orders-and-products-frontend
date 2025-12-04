import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { createProduct } from '../services/products.service';
import type { CreateProductDto, ProductResponse } from '../dtos/products.dto';

type MutationContext = {
  loadingToastId: string | number;
};

const PRODUCT_QUERY_KEY = ['products'];

export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation<
    ProductResponse,
    Error,
    CreateProductDto,
    MutationContext
  >({
    mutationFn: createProduct,

    onMutate: () => {
      const loadingToastId = toast.loading('Criando novo produto...', {
        duration: Infinity,
      });
      return { loadingToastId };
    },

    onSuccess: (data, _, context) => {
      toast.success(`Produto "${data.name}" criado!`, {
        id: context.loadingToastId,
        description: `ID: #${data.id}. Preço: R$ ${data.price.toFixed(2)}.`,
        duration: 3000,
      });

      queryClient.invalidateQueries({ queryKey: PRODUCT_QUERY_KEY });
    },

    onError: (error, _, context) => {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Falha desconhecida na submissão do produto.';

      toast.error('Erro ao criar produto', {
        id: context?.loadingToastId,
        description: errorMessage,
        duration: 5000,
      });
    },
  });

  return {
    isLoading: mutation.isPending,
    submitProduct: mutation.mutateAsync,
    ...mutation,
  };
};
