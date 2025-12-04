import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useForm } from '@tanstack/react-form';

import type { SignInDto } from '@/dtos/auth.dto';
import { useSignIn } from '@/hooks/use-sign-in';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Field, FieldError, FieldGroup } from '@/components/ui/field';
import { SignInSchema } from '@/schemas/auth.schema';

export const Route = createFileRoute('/login')({
  component: Login,
});

function Login() {
  const { submitSignIn, isPending } = useSignIn();
  const navigate = useNavigate();

  const form = useForm({
    defaultValues: {
      clientEmail: '',
      clientPassword: '',
    } as SignInDto,

    validators: {
      onSubmit: SignInSchema,
    },

    onSubmit: async ({ value }) => {
      try {
        const response = await submitSignIn(value);

        localStorage.setItem('userToken', response.token);

        navigate({ to: '/pedidos' });
      } catch (e) {
        console.log('Falha de login tratada pelo Toast.');
      }
    },
  });

  return (
    <Card className="w-full sm:max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Login</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          id="sign-in-form" // 💡 ID do formulário atualizado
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
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field>
                    <Label htmlFor={field.name}>E-mail</Label>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="email"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="seu.email@exemplo.com"
                      autoComplete="email"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
            <form.Field
              name="clientPassword"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field>
                    <Label htmlFor={field.name}>Senha</Label>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="password"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="********"
                      autoComplete="current-password"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button
            type="button"
            variant="outline"
            onClick={() => form.reset()}
            disabled={isPending}
          >
            Limpar
          </Button>
          <Button type="submit" form="sign-in-form" disabled={isPending}>
            {isPending ? 'Entrando...' : 'Entrar'}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
