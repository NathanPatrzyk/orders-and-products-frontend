import { createFileRoute } from '@tanstack/react-router';
import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  type ColumnDef,
} from '@tanstack/react-table';
import { useFindAllProducts } from '@/hooks/use-find-all-products';
import type { ProductResponse } from '@/dtos/products.dto';

import { Button } from '@/components/ui/button';
import { useDeleteProduct } from '@/hooks/use-delete-product';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export const Route = createFileRoute('/_authenticated/produtos')({
  component: Produtos,
});

function Produtos() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const { products, totalPages, isLoading } = useFindAllProducts(
    page,
    pageSize,
  );

  const columns: ColumnDef<ProductResponse>[] = [
    {
      accessorKey: 'id',
      header: 'ID',
      cell: (info) => `#${info.getValue()}`,
      size: 60,
    },
    {
      accessorKey: 'name',
      header: 'Nome',
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: 'description',
      header: 'Descrição',
      cell: (info) => {
        const desc = String(info.getValue());
        return desc.length > 50 ? `${desc.substring(0, 50)}...` : desc;
      },
    },
    {
      accessorKey: 'price',
      header: 'Preço',
      cell: (info) => {
        const price = Number(info.getValue());
        return new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL',
        }).format(price);
      },
      size: 100,
    },
    {
      accessorKey: 'quantity',
      header: 'Quantidade',
      cell: (info) => info.getValue(),
      size: 100,
    },
    {
      accessorKey: 'orderId',
      header: 'ID Pedido',
      cell: (info) => {
        const id = info.getValue();
        return id || 'N/A';
      },
      size: 120,
    },
    {
      id: 'actions',
      header: 'Ações',
      cell: (info) => {
        const product = info.row.original;
        return (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate({ to: `/editar-produto/${product.id}` })}
            >
              Editar
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => handleDelete(product.id)}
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
    data: products,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const { deleteProduct } = useDeleteProduct();
  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja deletar este produto?')) {
      try {
        await deleteProduct(id);
      } catch (e) {
        // erro já tratado pelo toast
      }
    }
  };

  return (
    <div className="container mx-auto py-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Produtos</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie todos os produtos do sistema
          </p>
        </div>
        <Button onClick={() => navigate({ to: '/produto' })} className="gap-2">
          + Criar Produto
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            Lista de Produtos ({products.length} de {totalPages * 10})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-12 text-muted-foreground">
              Carregando produtos...
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              Nenhum produto encontrado.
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
