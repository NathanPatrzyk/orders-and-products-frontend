import { createFileRoute } from '@tanstack/react-router';
import { useForm } from '@tanstack/react-form';
import type { CreateOrderDto } from '@/dtos/orders.dto';
import { useCreateOrder } from '@/hooks/use-create-order';
import { CreateOrderSchema } from '@/schemas/orders.schema';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Field, FieldError, FieldGroup } from '@/components/ui/field';

export const Route = createFileRoute('/pedido')({
  component: Pedido,
});

function Pedido() {
  const { submitOrder, isPending } = useCreateOrder();

  const form = useForm({
    defaultValues: {
      clientEmail: '',
      clientPassword: '',
    } as CreateOrderDto,

    validators: {
      onSubmit: CreateOrderSchema,
    },

    onSubmit: async ({ value }) => {
      try {
        await submitOrder(value);
        form.reset();
      } catch (e) {
        console.log('Erro de submissão do pedido. Mensagem exibida no Toast.');
      }
    },
  });

  return (
    <Card className="w-full sm:max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Criação de Pedido</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          id="create-order-form"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
          className="space-y-4"
        >
          <FieldGroup>
            <form.Field
              name="clientEmail"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field>
                    <Label htmlFor={field.name}>E-mail do Cliente</Label>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="email"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="seu.email@exemplo.com"
                      autoComplete="email"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
            <form.Field
              name="clientPassword"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field>
                    <Label htmlFor={field.name}>Senha</Label>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="password"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="********"
                      autoComplete="current-password"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Limpar
          </Button>
          <Button type="submit" form="create-order-form" disabled={isPending}>
            {isPending ? 'Enviando...' : 'Enviar'}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
