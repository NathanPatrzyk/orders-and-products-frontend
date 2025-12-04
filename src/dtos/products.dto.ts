export type CreateProductDto = {
  name: string;
  description: string;
  price: string | number;
  quantity: number;
  orderId: number;
};

export type ProductResponse = {
  id: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
  orderId: number;
  orderCode?: string;
  status?: string;
};
