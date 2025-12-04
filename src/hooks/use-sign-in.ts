import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { signIn } from '../services/auth.service';
import type { SignInDto, SignInResponse } from '../dtos/auth.dto';

type MutationContext = {
  loadingToastId: string | number;
};

const AUTH_QUERY_KEY = ['authStatus'];

export const useSignIn = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation<
    SignInResponse,
    Error,
    SignInDto,
    MutationContext
  >({
    mutationFn: signIn,

    onMutate: () => {
      const loadingToastId = toast.loading('Efetuando login...', {
        duration: Infinity,
      });
      return { loadingToastId };
    },

    onSuccess: (data, _, context) => {
      localStorage.setItem('userToken', data.token);

      toast.success(`Login efetuado com sucesso!`, {
        id: context.loadingToastId,
        description: `Bem-vindo(a), ${data.clientEmail}.`,
        duration: 3000,
      });

      queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEY });
    },

    onError: (error, _, context) => {
      const errorMessage =
        error instanceof Error ? error.message : 'Falha desconhecida no login.';

      toast.error('Erro no Login', {
        id: context?.loadingToastId,
        description: errorMessage,
        duration: 5000,
      });
    },
  });

  return {
    isLoading: mutation.isPending,
    submitSignIn: mutation.mutateAsync,
    ...mutation,
  };
};
