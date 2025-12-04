import { createFileRoute } from '@tanstack/react-router';
import { useNavigate } from '@tanstack/react-router';
import { useForm } from '@tanstack/react-form';
import { useCreateProduct } from '@/hooks/use-create-product';
import { CreateProductSchema } from '@/schemas/products.schema';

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

export const Route = createFileRoute('/_authenticated/produto')({
  component: Produto,
});

function parsePrice(value: string): number {
  if (!value || value.trim() === '') return 0;
  const normalized = value.replace(',', '.');
  const parsed = parseFloat(normalized);
  return isNaN(parsed) ? 0 : parsed;
}

function Produto() {
  const navigate = useNavigate();
  const { submitProduct, isPending } = useCreateProduct();

  const form = useForm({
    defaultValues: {
      name: '',
      description: '',
      price: '',
      quantity: '1',
      orderId: '1',
    } as any,

    validators: {
      onSubmit: CreateProductSchema as any,
    },

    onSubmit: async ({ value }) => {
      try {
        const productData = {
          ...value,
          price: parsePrice(String(value.price)),
          quantity: Number(value.quantity),
          orderId: Number(value.orderId),
        };
        await submitProduct(productData);
        form.reset();
        navigate({ to: '/produtos' });
      } catch (e) {
        console.log('Erro de submissão do produto. Mensagem exibida no Toast.');
      }
    },
  });

  return (
    <div className="container mx-auto py-8">
      <Card className="w-full sm:max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Criação de Produto</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            id="create-product-form"
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
            className="space-y-4"
          >
            <FieldGroup>
              <form.Field
                name="name"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field>
                      <Label htmlFor={field.name}>Nome do Produto</Label>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="text"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        placeholder="Ex: Nome do Produto"
                        autoComplete="off"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              />
              <form.Field
                name="description"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field>
                      <Label htmlFor={field.name}>Descrição</Label>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="text"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        placeholder="Ex: Descrição do Produto"
                        autoComplete="off"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              />
              <form.Field
                name="price"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field>
                      <Label htmlFor={field.name}>Preço (R$)</Label>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="text"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => {
                          const v = e.target.value;
                          field.handleChange(v);
                        }}
                        aria-invalid={isInvalid}
                        placeholder="Ex: 99,99 ou 99.99"
                        autoComplete="off"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              />
              <form.Field
                name="quantity"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field>
                      <Label htmlFor={field.name}>Quantidade</Label>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="number"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        placeholder="Ex: 1"
                        autoComplete="off"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              />
              <form.Field
                name="orderId"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field>
                      <Label htmlFor={field.name}>ID do Pedido</Label>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="number"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        placeholder="Ex: 1"
                        autoComplete="off"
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
        <CardFooter className="flex gap-2">
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate({ to: '/produtos' })}
            disabled={isPending}
          >
            Voltar
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => form.reset()}
            disabled={isPending}
          >
            Limpar
          </Button>
          <Button type="submit" form="create-product-form" disabled={isPending}>
            {isPending ? 'Enviando...' : 'Enviar'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
