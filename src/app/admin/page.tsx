import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { DollarSign, CalendarCheck, CreditCard } from 'lucide-react';
import { MonthlyRevenueChart } from './monthly-revenue-chart';

export default function AdminPage() {
  const stats = [
    {
      title: 'Ingresos Totales (Mes)',
      value: 'Q12,345.67',
      icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
      description: '+5.2% desde el mes pasado',
    },
    {
      title: 'Reservas (Hoy)',
      value: '14',
      icon: <CalendarCheck className="h-4 w-4 text-muted-foreground" />,
      description: '+3 que ayer',
    },
    {
      title: 'Pagos Procesados (Hoy)',
      value: '82',
      icon: <CreditCard className="h-4 w-4 text-muted-foreground" />,
      description: 'Total de Q4,890.00',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Panel Administrativo</h1>
        <p className="text-muted-foreground">
          Vista general de las operaciones y estadísticas municipales.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Ingresos Mensuales</CardTitle>
          <CardDescription>
            Resumen de los ingresos generados en los últimos 6 meses.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MonthlyRevenueChart />
        </CardContent>
      </Card>
    </div>
  );
}
