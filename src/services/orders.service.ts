import axios from 'axios';
import API from './api';
import type { CreateOrderDto, OrderResponse } from '../dtos/orders.dto';

export async function createOrder(
  orderData: CreateOrderDto,
): Promise<OrderResponse> {
  try {
    const response = await API.post<OrderResponse>('/orders', orderData);

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      const status = error.response.status;

      if (status >= 400 && status < 500) {
        throw new Error(
          'Os dados enviados estão incorretos ou incompletos. Por favor, verifique o formulário.',
        );
      } else if (status >= 500) {
        throw new Error(
          'Ocorreu uma falha interna no servidor. Tente novamente mais tarde.',
        );
      }
    }

    throw new Error(
      'Não foi possível conectar ao servidor. Verifique sua conexão com a internet.',
    );
  }
}
