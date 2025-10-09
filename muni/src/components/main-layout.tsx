
'use client';
import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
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
  LogIn,
  Users
} from 'lucide-react';
import Link from 'next/link';
import { User, allUsers as initialUsers } from '@/lib/data';

type LoggedInUser = {
  name: string;
  role: 'usuario' | 'admin' | 'empleado';
};

export const UserContext = React.createContext<{
  user: LoggedInUser | null;
  login: (user: LoggedInUser) => void;
  logout: () => void;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  addUser: (user: User) => void;
}>({
  user: null,
  login: () => {},
  logout: () => {},
  users: initialUsers,
  setUsers: () => {},
  addUser: () => {},
});

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<LoggedInUser | null>(null);
  const [users, setUsers] = useState<User[]>(initialUsers);

  useEffect(() => {
    // On initial load, check if we should be on the login page
    if (!user && pathname !== '/login' && pathname !== '/registro') {
       // Allow access to home page even if not logged in
      if (pathname !== '/') {
        // router.push('/login');
      }
    }
  }, [user, pathname, router]);

  const login = (loggedInUser: LoggedInUser) => {
    setUser(loggedInUser);
  };

  const logout = () => {
    setUser(null);
    router.push('/login');
  };
  
  const addUser = (newUser: User) => {
    setUsers(prevUsers => [...prevUsers, newUser]);
  };

  const menuItems = [
    { href: '/', label: 'Inicio', icon: LayoutDashboard },
    { href: '/pagos', label: 'Pagos', icon: CreditCard },
    { href: '/reservas', label: 'Reservas', icon: CalendarDays },
    { href: '/informacion', label: 'Información', icon: FileText },
  ];
  
  const adminMenuItems = [
    { href: '/admin', label: 'Panel', icon: Shield },
    { href: '/admin/users', label: 'Usuarios', icon: Users },
  ];

  const authMenuItems = user
    ? []
    : [
        { href: '/login', label: 'Iniciar Sesión', icon: LogIn, adminOnly: false },
        { href: '/registro', label: 'Registro', icon: UserPlus, adminOnly: false },
      ];


  return (
    <UserContext.Provider value={{ user, login, logout, users, setUsers, addUser }}>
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
            
            {user?.role === 'admin' && (
              <SidebarMenu>
                {adminMenuItems.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={item.href === '/admin' ? pathname === item.href : pathname.startsWith(item.href)}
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
            )}

            <SidebarMenu>
              {authMenuItems.map((item) => {
                 return (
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
                 )
              })}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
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
            {user && (
                 <div className="text-sm text-muted-foreground">
                    Sesión iniciada como: <span className="font-semibold text-foreground">{user.name} ({user.role})</span>
                </div>
            )}
          </Header>
          <div className="p-4 md:p-6 lg:p-8">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </UserContext.Provider>
  );
}
