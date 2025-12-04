import { createFileRoute } from '@tanstack/react-router';
import { useNavigate, useParams } from '@tanstack/react-router';
import { useForm } from '@tanstack/react-form';
import { useEffect } from 'react';
import { useGetProduct } from '@/hooks/use-get-product';
import { useUpdateProduct } from '@/hooks/use-update-product';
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

export const Route = createFileRoute('/_authenticated/editar-produto/$id')({
  component: EditarProduto,
});

function parsePrice(value: string): number {
  if (!value || value.trim() === '') return 0;
  const normalized = value.replace(/\./g, '').replace(',', '.');
  const parsed = parseFloat(normalized);
  return isNaN(parsed) ? 0 : parsed;
}

export function EditarProduto() {
  const { id } = useParams({ from: '/_authenticated/editar-produto/$id' });
  const navigate = useNavigate();
  const productId = parseInt(id, 10);

  const { product, isLoading: isLoadingProduct } = useGetProduct(productId);
  const { updateProduct, isLoading: isUpdating } = useUpdateProduct();

  const form = useForm({
    defaultValues: {
      name: '',
      description: '',
      price: '',
      quantity: '',
      orderId: '',
    },
    validators: {
      onSubmit: CreateProductSchema as unknown as any,
    },
    onSubmit: async ({ value }) => {
      try {
        const productData = {
          name: value.name,
          description: value.description,
          price: parsePrice(value.price),
          quantity: Number(value.quantity),
          orderId: Number(value.orderId),
        };
        console.log('Enviando dados do produto:', productData);
        await updateProduct({ id: productId, data: productData });
        navigate({ to: '/produtos' });
      } catch (e) {
        console.log(
          'Erro de atualização do produto. Mensagem exibida no Toast.',
        );
      }
    },
  });

  useEffect(() => {
    if (product) {
      form.setFieldValue('name', product.name);
      form.setFieldValue('description', product.description);
      form.setFieldValue('price', String(product.price).replace('.', ','));
      form.setFieldValue('quantity', String(product.quantity));
      form.setFieldValue('orderId', String(product.orderId ?? 1));
    }
  }, [product]);

  if (isLoadingProduct) {
    return (
      <div className="container mx-auto py-8">
        <Card className="w-full sm:max-w-md mx-auto">
          <CardContent className="py-12 text-center text-muted-foreground">
            Carregando produto...
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto py-8">
        <Card className="w-full sm:max-w-md mx-auto">
          <CardContent className="py-12 text-center text-destructive">
            Produto não encontrado.
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <Card className="w-full sm:max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Editar Produto #{product.id}</CardTitle>
        </CardHeader>

        <CardContent>
          <form
            id="update-product-form"
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
            className="space-y-4"
          >
            <FieldGroup>
              {/* Nome */}
              <form.Field
                name="name"
                children={(field) => {
                  const invalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field>
                      <Label htmlFor={field.name}>Nome do Produto</Label>
                      <Input
                        id={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="Ex: Produto"
                      />
                      {invalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              />

              {/* Descrição */}
              <form.Field
                name="description"
                children={(field) => {
                  const invalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field>
                      <Label htmlFor={field.name}>Descrição</Label>
                      <Input
                        id={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="Ex: Descrição do Produto"
                      />
                      {invalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              />

              {/* Preço */}
              <form.Field
                name="price"
                children={(field) => {
                  const invalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field>
                      <Label htmlFor={field.name}>Preço (R$)</Label>
                      <Input
                        id={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="Ex: 99,99"
                      />
                      {invalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              />

              {/* Quantidade */}
              <form.Field
                name="quantity"
                children={(field) => {
                  const invalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field>
                      <Label htmlFor={field.name}>Quantidade</Label>
                      <Input
                        id={field.name}
                        type="number"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="Ex: 1"
                      />
                      {invalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              />

              {/* Order ID */}
              <form.Field
                name="orderId"
                children={(field) => {
                  const invalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field>
                      <Label htmlFor={field.name}>ID do Pedido</Label>
                      <Input
                        id={field.name}
                        type="number"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="Ex: 1"
                      />
                      {invalid && (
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
            disabled={isUpdating}
          >
            Voltar
          </Button>

          <Button
            type="submit"
            form="update-product-form"
            disabled={isUpdating}
          >
            {isUpdating ? 'Atualizando...' : 'Atualizar'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
