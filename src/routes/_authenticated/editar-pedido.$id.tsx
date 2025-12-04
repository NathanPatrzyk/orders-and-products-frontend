import {
  createFileRoute,
  useNavigate,
  useParams,
} from '@tanstack/react-router';
import { useForm } from '@tanstack/react-form';
import { useEffect } from 'react';
import { useGetOrder } from '@/hooks/use-get-order';
import { useUpdateOrder } from '@/hooks/use-update-order';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Field, FieldGroup } from '@/components/ui/field';

export const Route = createFileRoute('/_authenticated/editar-pedido/$id')({
  component: EditarPedido,
});

const STATUS_OPTIONS = [
  { value: 'PENDING', label: 'Pendente' },
  { value: 'PROCESSING', label: 'Processando' },
  { value: 'SHIPPED', label: 'Enviado' },
  { value: 'DELIVERED', label: 'Entregue' },
  { value: 'CANCELLED', label: 'Cancelado' },
];

function EditarPedido() {
  const { id } = useParams({ from: '/_authenticated/editar-pedido/$id' });
  const navigate = useNavigate();
  const orderId = parseInt(id, 10);

  const { order, isLoading: isLoadingOrder } = useGetOrder(orderId);
  const { updateOrder, isLoading: isUpdating } = useUpdateOrder();

  const form = useForm({
    defaultValues: {
      status: '',
      clientEmail: '',
    },

    onSubmit: async ({ value }) => {
      try {
        const payload = {
          status: String(value.status),
          clientEmail: String(value.clientEmail || ''),
        };
        console.log('Enviando atualização do pedido:', payload);
        await updateOrder({ id: orderId, data: payload });
        navigate({ to: '/pedidos' });
      } catch (e) {
        console.log(
          'Erro de atualização do pedido. Mensagem exibida no Toast.',
        );
      }
    },
  });

  // Atualizar formulário quando o pedido é carregado
  useEffect(() => {
    if (order) {
      form.setFieldValue('status', order.status ?? 'PENDING');
      form.setFieldValue('clientEmail', order.clientEmail ?? '');
    }
  }, [order, form]);

  if (isLoadingOrder) {
    return (
      <div className="container mx-auto py-8">
        <Card className="w-full sm:max-w-md mx-auto">
          <CardContent className="py-12 text-center text-muted-foreground">
            Carregando pedido...
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto py-8">
        <Card className="w-full sm:max-w-md mx-auto">
          <CardContent className="py-12 text-center text-destructive">
            Pedido não encontrado.
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <Card className="w-full sm:max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Editar Pedido #{order.id}</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            id="update-order-form"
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
                  return (
                    <Field>
                      <Label htmlFor={field.name}>Email do Cliente</Label>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="email"
                        value={field.state.value}
                        disabled
                        placeholder="Email do cliente"
                      />
                    </Field>
                  );
                }}
              />

              <form.Field
                name="status"
                children={(field) => {
                  return (
                    <Field>
                      <Label htmlFor={field.name}>Status</Label>
                      <Select
                        value={field.state.value}
                        onValueChange={(value) => field.handleChange(value)}
                      >
                        <SelectTrigger id={field.name}>
                          <SelectValue placeholder="Selecione um status" />
                        </SelectTrigger>
                        <SelectContent>
                          {STATUS_OPTIONS.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                  );
                }}
              />

              <div className="p-3 bg-muted rounded-md text-sm space-y-1">
                <p>
                  <strong>ID:</strong> #{order.id}
                </p>
                <p>
                  <strong>Código:</strong> {order.orderCode || 'N/A'}
                </p>
                {order.createdAt && (
                  <p>
                    <strong>Criado em:</strong>{' '}
                    {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                  </p>
                )}
              </div>
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate({ to: '/pedidos' })}
            disabled={isUpdating}
          >
            Voltar
          </Button>
          <Button type="submit" form="update-order-form" disabled={isUpdating}>
            {isUpdating ? 'Atualizando...' : 'Atualizar'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
