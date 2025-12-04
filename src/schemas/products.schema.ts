import { z } from 'zod';

export const CreateProductSchema = z.object({
  // ... (name e description permanecem iguais) ...

  // O campo price já está tratando string -> number corretamente,
  // mas vamos padronizá-lo para usar a conversão de número mais simples:
  price: z
    .string()
    .min(1, 'O preço é obrigatório.')
    .refine((v) => /^-?[\d.,]+$/.test(v), 'O preço precisa ser um número!')
    .transform((v) => {
      const normalized = v.replace(/\./g, '').replace(',', '.');
      return Number(normalized);
    })
    .refine((n) => !isNaN(n), 'O preço precisa ser um número!')
    .refine((n) => n > 0, 'O preço deve ser maior que 0'),

  // ✨ CORREÇÃO PARA QUANTITY: Esperar String e converter
  quantity: z
    .string() // 1. Mudar para string para receber o input
    .min(1, 'A quantidade é obrigatória.') // 2. Validar se a string não está vazia
    .refine(
      (val) => !isNaN(Number(val)),
      'A quantidade deve ser um número válido.',
    ) // 3. Validar se a string é numérica
    .transform((val) => Number(val)) // 4. Converter a string para number
    .refine(
      (n) => n === Math.floor(n),
      'A quantidade deve ser um número inteiro.',
    ) // 5. Validar que é inteiro
    .refine((n) => n > 0, 'A quantidade deve ser positiva.'),

  // ✨ CORREÇÃO PARA ORDER ID: Esperar String e converter
  orderId: z
    .string() // 1. Mudar para string para receber o input
    .min(1, 'O ID do pedido é obrigatório.')
    .refine(
      (val) => !isNaN(Number(val)),
      'O ID do pedido deve ser um número válido.',
    )
    .transform((val) => Number(val))
    .refine(
      (n) => n === Math.floor(n),
      'O ID do pedido precisa ser um número inteiro!',
    )
    .refine((n) => n > 0, 'O ID do pedido precisa ser positivo!'),
});
