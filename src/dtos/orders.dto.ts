export type CreateOrderDto = {
  clientEmail: string;
  clientPassword: string;
};

export type OrderResponse = {
  id: number;
  status: string;
  clientEmail: string;
  orderCode?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type UpdateOrderDto = {
  status?: string;
  clientEmail?: string;
};
