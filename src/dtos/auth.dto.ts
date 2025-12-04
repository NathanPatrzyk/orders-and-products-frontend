export type SignInDto = {
  clientEmail: string;
  clientPassword: string;
};

export type SignInResponse = {
  id: number;
  clientEmail: string;
  token: string;
};
