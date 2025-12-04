import { z } from 'zod';

export const SignInSchema = z.object({
  clientEmail: z
    .string()
    .email('E-mail inválido.')
    .min(1, 'O E-mail é obrigatório.'),
  clientPassword: z
    .string()
    .min(6, 'A senha deve ter pelo menos 6 caracteres.')
    .regex(/[a-z]+/, 'A senha deve conter no mínimo 1 letra minúscula.')
    .regex(/[A-Z]+/, 'A senha deve conter no mínimo 1 letra maiúscula.')
    .regex(/[0-9]+/, 'A senha deve conter no mínimo 1 número.')
    .regex(
      /[^a-zA-Z0-9\s]+/,
      'A senha deve conter no mínimo 1 símbolo especial.',
    ),
});
