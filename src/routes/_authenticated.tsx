import { Outlet, createFileRoute, redirect } from '@tanstack/react-router';

const AUTH_TOKEN_KEY = 'userToken';

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: ({ location }) => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);

    if (!token) {
      console.log('Usuário não autenticado. Redirecionando para login.');

      throw redirect({
        to: '/login',
        search: {
          redirect: location.href,
        },
      });
    }
  },

  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  return <Outlet />;
}
