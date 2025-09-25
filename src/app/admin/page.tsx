import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { DollarSign, CalendarCheck, CreditCard, Users, Droplets, Flower2, BarChart3, Clock } from 'lucide-react';
import { MonthlyRevenueChart } from './monthly-revenue-chart';

const ornatoStats = [
    { label: "Q4.00 (Primer DPI)", count: 120 },
    { label: "Q10.00", count: 85 },
    { label: "Q15.00", count: 230 },
    { label: "Q50.00", count: 95 },
    { label: "Q75.00", count: 40 },
    { label: "Q100.00", count: 25 },
    { label: "Q150.00", count: 15 },
]

export default function AdminPage() {
  const stats = [
    {
      title: 'Ingresos Totales (Mes)',
      value: 'Q12,345.67',
      icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
      description: '+5.2% desde el mes pasado',
    },
    {
      title: 'Reservas (Mes)',
      value: '42',
      icon: <CalendarCheck className="h-4 w-4 text-muted-foreground" />,
      description: '14 activas para hoy',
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

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
         <Card>
            <CardHeader>
                <div className="flex items-center gap-3">
                    <Flower2 className="h-6 w-6" />
                    <CardTitle>Estadísticas de Boleto de Ornato (Mes Actual)</CardTitle>
                </div>
                <CardDescription>
                    Cantidad de boletos comprados por categoría.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-3">
                    {ornatoStats.map(stat => (
                        <li key={stat.label} className="flex justify-between items-center text-sm">
                            <span className="text-muted-foreground">{stat.label}</span>
                            <span className="font-medium">{stat.count} <span className="text-xs text-muted-foreground">und.</span></span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
         <Card>
            <CardHeader>
                 <div className="flex items-center gap-3">
                    <Droplets className="h-6 w-6" />
                    <CardTitle>Estadísticas de Canon de Agua (Mes Actual)</CardTitle>
                </div>
                <CardDescription>
                    Resumen de pagos del servicio de agua.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Total Recaudado</span>
                    <span className="text-2xl font-bold">Q8,450.50</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Pagos Realizados</span>
                    <span className="text-2xl font-bold">350</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Pago Promedio</span>
                    <span className="text-2xl font-bold">Q24.14</span>
                </div>
            </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <BarChart3 className="h-6 w-6" />
              <CardTitle>Uso de la Cancha Municipal (Mes)</CardTitle>
            </div>
            <CardDescription>
              Estadísticas de uso y horarios más populares.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Total de Reservas</span>
              <span className="text-2xl font-bold">42</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Ingresos por Reservas</span>
              <span className="text-2xl font-bold">Q1,470.00</span>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-muted-foreground flex items-center gap-2"><Clock className="h-4 w-4" /> Horario Pico</span>
                <span className="font-bold">6:00 PM</span>
            </div>
          </CardContent>
        </Card>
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
