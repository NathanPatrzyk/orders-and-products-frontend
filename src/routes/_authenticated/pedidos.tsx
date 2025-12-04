import { createFileRoute } from '@tanstack/react-router';
import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  type ColumnDef,
} from '@tanstack/react-table';
import { useFindAllOrders } from '@/hooks/use-find-all-orders';
import type { OrderResponse } from '@/dtos/orders.dto';

import { Button } from '@/components/ui/button';
import { useDeleteOrder } from '@/hooks/use-delete-order';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export const Route = createFileRoute('/_authenticated/pedidos')({
  component: Pedidos,
});

function Pedidos() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const { orders, totalPages, isLoading } = useFindAllOrders(page, pageSize);

  const columns: ColumnDef<OrderResponse>[] = [
    {
      accessorKey: 'id',
      header: 'ID',
      cell: (info) => `#${info.getValue()}`,
      size: 60,
    },
    {
      accessorKey: 'clientEmail',
      header: 'Email do Cliente',
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (info) => {
        const status = String(info.getValue());
        return (
          <span
            className={`inline-block px-3 py-1 rounded text-xs font-medium ${getStatusColor(status)}`}
          >
            {getStatusLabel(status)}
          </span>
        );
      },
      size: 100,
    },
    // {
    //   accessorKey: 'createdAt',
    //   header: 'Criado em',
    //   cell: (info) => {
    //     const date = info.getValue();
    //     if (!date) return 'N/A';
    //     return new Date(String(date)).toLocaleDateString('pt-BR');
    //   },
    //   size: 120,
    // },
    {
      id: 'actions',
      header: 'Ações',
      cell: (info) => {
        const order = info.row.original;
        return (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate({ to: `/editar-pedido/${order.id}` })}
            >
              Editar
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => handleDelete(order.id)}
            >
              Deletar
            </Button>
          </div>
        );
      },
      size: 150,
    },
  ];

  const table = useReactTable({
    data: orders,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const { deleteOrder } = useDeleteOrder();
  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja deletar este pedido?')) {
      try {
        await deleteOrder(id);
      } catch (e) {}
    }
  };

  return (
    <div className="container mx-auto py-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Pedidos</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie todos os pedidos do sistema
          </p>
        </div>
        <Button onClick={() => navigate({ to: '/pedido' })} className="gap-2">
          + Criar Pedido
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            Lista de Pedidos ({orders.length} de {totalPages * 10})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-12 text-muted-foreground">
              Carregando pedidos...
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              Nenhum pedido encontrado.
            </div>
          ) : (
            <div className="overflow-x-auto border rounded-md">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id} className="border-b">
                      {headerGroup.headers.map((header) => (
                        <th
                          key={header.id}
                          className="px-4 py-3 text-left font-semibold"
                          style={{
                            width: header.getSize(),
                          }}
                        >
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext(),
                              )}
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody>
                  {table.getRowModel().rows.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b hover:bg-muted/50 transition-colors"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td
                          key={cell.id}
                          className="px-4 py-3"
                          style={{
                            width: cell.column.columnDef.size,
                          }}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex items-center justify-between border-t pt-4">
          <div className="text-sm text-muted-foreground">
            Total de páginas: {Math.max(1, totalPages)}
          </div>
          <div className="flex gap-1 items-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage(1)}
              disabled={page === 1 || isLoading}
              className="px-2"
            >
              «
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1 || isLoading}
              className="px-2"
            >
              ‹
            </Button>
            <div className="px-4 text-sm font-medium">
              Página {page} de {Math.max(1, totalPages)}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages || isLoading}
              className="px-2"
            >
              ›
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage(totalPages)}
              disabled={page === totalPages || isLoading}
              className="px-2"
            >
              »
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}

function getStatusLabel(status: string): string {
  const statusMap: Record<string, string> = {
    PENDING: 'Pendente',
    PROCESSING: 'Processando',
    SHIPPED: 'Enviado',
    DELIVERED: 'Entregue',
    CANCELLED: 'Cancelado',
  };
  return statusMap[status] || status;
}

function getStatusColor(status: string): string {
  const colorMap: Record<string, string> = {
    PENDING:
      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100',
    PROCESSING: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
    SHIPPED:
      'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100',
    DELIVERED:
      'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
    CANCELLED: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100',
  };
  return (
    colorMap[status] ||
    'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100'
  );
}
