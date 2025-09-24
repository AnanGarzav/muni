'use client';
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
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { href: '/', label: 'Inicio', icon: LayoutDashboard },
    { href: '/pagos', label: 'Pagos', icon: CreditCard },
    { href: '/reservas', label: 'Reservas', icon: CalendarDays },
    { href: '/informacion', label: 'Información', icon: FileText },
    { href: '/registro', label: 'Registro', icon: UserPlus },
  ];

  const adminMenuItems = [
    { href: '/admin', label: 'Panel', icon: Shield },
  ];

  return (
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
            <div className="flex items-center justify-start p-4">
                <div 
                  className="group-data-[collapsed=icon]:hidden text-4xl"
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    color: '#FFD700',
                    textShadow: '0 0 5px #FFF, 0 0 10px #FFF, 0 0 15px #FFF, 0 0 20px #FFD700, 0 0 35px #FFD700, 0 0 40px #FFD700, 0 0 50px #FFD700'
                  }}
                >
                    HS
                </div>
            </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header />
        <div className="p-4 md:p-6 lg:p-8">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
