
'use client';
import { useState, useContext } from 'react';
import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { LogIn, Mail, Lock } from 'lucide-react';
import { UserContext } from '@/components/main-layout';

export default function LoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const { login } = useContext(UserContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Simulating login logic
    if (username === 'admin' && password === '123') {
      login({ name: 'Administrador', role: 'admin' });
      toast({
        title: 'Inicio de Sesión Exitoso',
        description: 'Bienvenido, Administrador.',
      });
      router.push('/admin');
    } else if (username === 'angel' && password === '123') {
      login({ name: 'Ángel', role: 'usuario' });
      toast({
        title: 'Inicio de Sesión Exitoso',
        description: 'Bienvenido, Ángel.',
      });
      router.push('/');
    } else if (username === 'emma' && password === '123') {
      login({ name: 'Emma', role: 'empleado' });
      toast({
        title: 'Inicio de Sesión Exitoso',
        description: 'Bienvenida, Emma.',
      });
      router.push('/');
    } else if (username === 'empleado' && password === '123') {
      login({ name: 'Empleado', role: 'empleado' });
      toast({
        title: 'Inicio de Sesión Exitoso',
        description: 'Bienvenido, Empleado.',
      });
      router.push('/');
    } else {
      toast({
        variant: 'destructive',
        title: 'Error de Inicio de Sesión',
        description: 'Usuario o contraseña incorrectos.',
      });
    }
  };

  return (
    <>
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold font-headline">Iniciar Sesión</h1>
        <p className="text-muted-foreground">
          Acceda a su cuenta para continuar.
        </p>
      </div>
      <div className="flex justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-2">
              <LogIn className="h-8 w-8" />
            </div>
            <CardTitle>Bienvenido de Vuelta</CardTitle>
            <CardDescription>
              Ingrese sus credenciales para acceder a su cuenta.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Usuario</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="username"
                    name="username"
                    placeholder="Usuario"
                    required
                    className="pl-9"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    required
                    className="pl-9"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" type="submit">
                Iniciar Sesión
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </>
  );
}
