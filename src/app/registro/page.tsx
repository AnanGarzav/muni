'use client';
import { useState, useContext } from 'react';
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
import { UserPlus, Mail, Lock, User, Briefcase, Building } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { UserContext } from '@/components/main-layout';
import type { User as UserType } from '@/lib/data';

export default function RegistroPage() {
  const { toast } = useToast();
  const { addUser } = useContext(UserContext);

  const handleRegister = (e: React.FormEvent<HTMLFormElement>, role: 'usuario' | 'empleado') => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    
    // Generate a more unique ID
    const uniqueId = `user-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    
    const newUser: UserType = {
      id: uniqueId,
      name,
      email: email || `${name.toLowerCase().replace(/\s/g, '.')}@muni.gt`,
      role: role,
      status: 'activo',
    };
    
    addUser(newUser);
    
    toast({
      title: 'Registro Exitoso',
      description: `La cuenta para ${name} ha sido creada.`,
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
        <Card className="w-full max-w-lg">
           <CardHeader className="text-center">
             <div className="flex justify-center mb-2">
                <UserPlus className="h-8 w-8" />
            </div>
            <CardTitle>Crear una Cuenta</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="usuario" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="usuario">
                  <User className="mr-2 h-4 w-4" />
                  Público General
                </TabsTrigger>
                <TabsTrigger value="trabajador">
                  <Building className="mr-2 h-4 w-4" />
                  Trabajador Municipal
                </TabsTrigger>
              </TabsList>
              <TabsContent value="usuario">
                <form onSubmit={(e) => handleRegister(e, 'usuario')}>
                  <CardHeader>
                    <CardDescription>
                      Complete el formulario para registrarse como ciudadano.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name-user">Nombre Completo</Label>
                       <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="name-user" name="name" placeholder="Su nombre" required className="pl-9" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email-user">Correo Electrónico</Label>
                      <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="email-user" name="email" type="email" placeholder="su@correo.com" required className="pl-9" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password-user">Contraseña</Label>
                      <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="password-user" name="password" type="password" placeholder="•••••••• (la contraseña es '123')" required className="pl-9" />
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full" type="submit">
                      Registrarme
                    </Button>
                  </CardFooter>
                </form>
              </TabsContent>
              <TabsContent value="trabajador">
                 <form onSubmit={(e) => handleRegister(e, 'empleado')}>
                  <CardHeader>
                    <CardDescription>
                      Si es trabajador municipal, complete los siguientes campos.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name-worker">Nombre Completo</Label>
                      <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="name-worker" name="name" placeholder="Su nombre" required className="pl-9" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="worker-code">Código de Trabajador</Label>
                      <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="worker-code" name="worker_code" placeholder="Ej: MUNI-0123" required className="pl-9" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="position">Puesto</Label>
                      <div className="relative">
                          <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="position" name="position" placeholder="Ej: Receptor" required className="pl-9" />
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full" type="submit">
                      Registrarme como Trabajador
                    </Button>
                  </CardFooter>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
