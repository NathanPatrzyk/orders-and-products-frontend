import axios from 'axios';
import API from './api';
import type { SignInDto, SignInResponse } from '../dtos/auth.dto';

export async function signIn(signInData: SignInDto): Promise<SignInResponse> {
  try {
    const response = await API.post<SignInResponse>('/auth', signInData);

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      const status = error.response.status;

      if (status === 401) {
        throw new Error(
          'E-mail ou senha incorretos. Por favor, tente novamente.',
        );
      } else if (status === 400) {
        throw new Error(
          'Os dados enviados estão incompletos ou mal formatados.',
        );
      } else if (status >= 400 && status < 500) {
        throw new Error(
          'Ocorreu um erro no cliente ao tentar efetuar o login.',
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
