'use client';
import React, { useState } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
  SidebarInset,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Header } from './header';
import {
  LayoutDashboard,
  CreditCard,
  CalendarDays,
  FileText,
  Shield,
  Landmark,
  UserPlus,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export const UserContext = React.createContext({
  userRole: 'usuario',
  setUserRole: (role: string) => {},
  userName: 'Ángel',
});

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [userRole, setUserRole] = useState('usuario');
  const userName = userRole === 'admin' ? 'Administrador' : 'Ángel';

  const menuItems = [
    { href: '/', label: 'Inicio', icon: LayoutDashboard },
    { href: '/pagos', label: 'Pagos', icon: CreditCard },
    { href: '/reservas', label: 'Reservas', icon: CalendarDays },
    { href: '/informacion', label: 'Información', icon: FileText },
    { href: '/registro', label: 'Registro', icon: UserPlus },
  ];

  const adminMenuItems = [{ href: '/admin', label: 'Panel', icon: Shield }];

  return (
    <UserContext.Provider value={{ userRole, setUserRole, userName }}>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-lg">
                <Landmark className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="group-data-[collapsed=icon]:hidden">
                <h2 className="text-lg font-semibold text-sidebar-foreground font-headline">
                  Municipalidad de Ipala
                </h2>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
            <SidebarSeparator className="my-4" />
            <SidebarMenu>
              {adminMenuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(item.href)}
                    tooltip={item.label}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <div className="p-4 space-y-2 group-data-[collapsed=icon]:hidden">
                <Label className="text-xs text-sidebar-foreground/70">Simular Rol:</Label>
                 <Select value={userRole} onValueChange={setUserRole}>
                  <SelectTrigger className="w-full bg-sidebar-accent border-sidebar-border text-sidebar-foreground">
                    <SelectValue placeholder="Seleccionar rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usuario">
                        <div className="flex items-center gap-2">
                            <Users className="h-4 w-4" />
                            <span>Usuario (Ángel)</span>
                        </div>
                    </SelectItem>
                    <SelectItem value="admin">
                         <div className="flex items-center gap-2">
                            <Shield className="h-4 w-4" />
                            <span>Admin</span>
                        </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
            </div>
            <div
              className="group-data-[collapsed=icon]:hidden text-4xl text-center p-4"
              style={{
                fontFamily: "'Dancing Script', cursive",
                color: '#FFD700',
                textShadow: '0 0 5px #FFF, 0 0 10px #FFD700',
              }}
            >
              HS
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <Header>
            <div className="text-sm text-muted-foreground">
              Sesión iniciada como: <span className="font-semibold text-foreground">{userName}</span>
            </div>
          </Header>
          <div className="p-4 md:p-6 lg:p-8">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </UserContext.Provider>
  );
}
