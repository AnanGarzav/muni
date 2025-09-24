'use client';
import { useState } from 'react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { UserPlus, Mail, Lock, User } from 'lucide-react';

export default function RegistroPage() {
  const { toast } = useToast();
  const [role, setRole] = useState('usuario');

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');

    console.log({ name, email, password, role });

    toast({
      title: 'Registro Exitoso',
      description: `El usuario ${name} ha sido registrado como ${role}.`,
    });
    
    e.currentTarget.reset();
  };

  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Registro de Usuario</h1>
        <p className="text-muted-foreground">
          Cree una cuenta para acceder a los servicios personalizados.
        </p>
      </div>
      <div className="flex justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-2">
                <UserPlus className="h-8 w-8" />
            </div>
            <CardTitle>Crear una Cuenta</CardTitle>
            <CardDescription>
              Complete el formulario para registrarse.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleRegister}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre Completo</Label>
                <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="name" name="name" placeholder="Su nombre" required className="pl-9" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="email" name="email" type="email" placeholder="su@correo.com" required className="pl-9" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="password" name="password" type="password" placeholder="••••••••" required className="pl-9" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Rol de Usuario</Label>
                <Select onValueChange={setRole} defaultValue={role}>
                  <SelectTrigger id="role">
                    <SelectValue placeholder="Seleccione un rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usuario">Usuario</SelectItem>
                    <SelectItem value="administrador">Administrador</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" type="submit">
                Registrarse
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </>
  );
}
