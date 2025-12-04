import axios from 'axios';
import API from './api';
import type { CreateProductDto, ProductResponse } from '../dtos/products.dto';

export async function createProduct(
  productData: CreateProductDto,
): Promise<ProductResponse> {
  try {
    const response = await API.post<ProductResponse>('/products', productData);

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      const status = error.response.status;

      if (status === 401 || status === 403) {
        throw new Error('Acesso negado. Por favor, faça login novamente.');
      }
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

export async function getProducts(): Promise<ProductResponse[]> {
  try {
    const response = await API.get<ProductResponse[]>('/products');

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      const status = error.response.status;

      if (status === 401 || status === 403) {
        throw new Error('Acesso negado. Por favor, faça login novamente.');
      } else if (status >= 400 && status < 500) {
        const errorMessage =
          error.response.data.message ||
          'Erro ao buscar produtos. Tente novamente.';
        const finalMessage = Array.isArray(errorMessage)
          ? errorMessage[0]
          : errorMessage;
        throw new Error(finalMessage);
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
