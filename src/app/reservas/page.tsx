
'use client';
import React, { useState, useContext, useEffect } from 'react';
import { addDays, format, isEqual, parse } from 'date-fns';
import { es } from 'date-fns/locale';
import {
  Calendar as CalendarIcon,
  CheckCircle,
  User,
  Clock,
  Circle,
  CreditCard,
  Calendar,
  Lock,
  Users,
  List,
  Download,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { courtTimeSlots, existingReservations, Reservation } from '@/lib/data';
import { ScrollArea } from '@/components/ui/scroll-area';
import { UserContext } from '@/components/main-layout';
import { useRouter } from 'next/navigation';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';


const AdminReservationList = ({ reservations }: { reservations: Reservation[] }) => {
    const sortedReservations = [...reservations].sort((a, b) => {
        const dateA = a.date.getTime();
        const dateB = b.date.getTime();
        if (dateA !== dateB) {
            return dateA - dateB;
        }
        // Assuming time is in "h:mm a" format
        const timeA = parse(a.time, 'h:mm a', new Date());
        const timeB = parse(b.time, 'h:mm a', new Date());
        return timeA.getTime() - timeB.getTime();
    });

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Users className="h-6 w-6" />
          <CardTitle>Listado de Reservas</CardTitle>
        </div>
        <CardDescription>
          Vista de todas las reservas de la cancha municipal.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead>Hora</TableHead>
                <TableHead>Reservado por</TableHead>
                <TableHead>Email</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedReservations.map((reservation, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{format(reservation.date, 'PPP', { locale: es })}</TableCell>
                  <TableCell>{reservation.time}</TableCell>
                  <TableCell>{reservation.name}</TableCell>
                  <TableCell>{reservation.email}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};


export default function ReservasPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [date, setDate] = useState<Date | undefined>(addDays(new Date(), 1));
  const [reservations, setReservations] = useState<Reservation[]>(existingReservations);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<Reservation & { transactionId: string } | null>(null);
  const [showAdminList, setShowAdminList] = useState(false);

  const { user } = useContext(UserContext);

  useEffect(() => {
    if (!user) {
      toast({
        title: "Requiere Iniciar Sesión",
        description: "Debe iniciar sesión para hacer una reserva.",
        variant: "destructive"
      });
      router.push('/login');
    }
  }, [user, router, toast]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const disabledDays = [{ before: addDays(today, 1) }];
  const reservationCost = 35.0;


  const bookedSlotsForSelectedDate = date
    ? reservations
        .filter((r) => isEqual(new Date(r.date), date))
        .map((r) => r.time)
    : [];

  const handleTimeSelect = (time: string, isBooked: boolean) => {
    if (!user) {
      toast({
        title: "Requiere Iniciar Sesión",
        description: "Debe iniciar sesión para hacer una reserva.",
        variant: "destructive"
      });
      router.push('/login');
      return;
    }
    if (!isBooked) {
      setSelectedTime(time);
    } else {
      toast({
        variant: 'destructive',
        title: 'Horario No Disponible',
        description: `El horario de las ${time} ya se encuentra reservado.`,
      });
    }
  };

  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!date || !selectedTime || !user) return;

    const newBooking = {
      date,
      time: selectedTime,
      name: user.name,
      email: `${user.name.toLowerCase().replace(' ', '.')}@example.com`,
    };

    setReservations([...reservations, newBooking]);
    setBookingDetails({ ...newBooking, transactionId: (Math.random() * 1000000000).toFixed(0) });
    setSelectedTime(null);
    setShowConfirmationModal(true);
  };

  const handleDownloadReceipt = () => {
    if (!bookingDetails) return;

    const receiptContent = `
========================================
    COMPROBANTE DE PAGO - RESERVA
========================================

Gracias por su pago, ${bookingDetails.name}.

Su reserva ha sido confirmada.

----------------------------------------
        DETALLES DE LA RESERVA
----------------------------------------
Fecha: ${format(bookingDetails.date, 'PPP', { locale: es })}
Hora: ${bookingDetails.time}
Reservado a nombre de: ${bookingDetails.name}

----------------------------------------
        DETALLES DEL PAGO
----------------------------------------
Monto Pagado: Q${reservationCost.toFixed(2)}
ID de Transacción: ${bookingDetails.transactionId}
Fecha de Transacción: ${new Date().toLocaleString('es-GT')}
Método de Pago: Tarjeta de Crédito/Débito (Prueba)

========================================
    Municipalidad de Ipala
========================================
    `;

    const blob = new Blob([receiptContent.trim()], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `comprobante-reserva-${bookingDetails.transactionId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center h-full">
        <p>Redirigiendo a la página de inicio de sesión...</p>
      </div>
    );
  }


  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">
          Reserva de la Cancha Municipal
        </h1>
        <p className="text-muted-foreground">
          Seleccione una fecha y hora para su reserva. El costo es de Q
          {reservationCost.toFixed(2)}.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Seleccionar Fecha</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={'outline'}
                  className={cn(
                    'w-full justify-start text-left font-normal',
                    !date && 'text-muted-foreground'
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? (
                    format(date, 'PPP', { locale: es })
                  ) : (
                    <span>Seleccione una fecha</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <CalendarComponent
                  mode="single"
                  selected={date}
                  onSelect={(d) => {
                    if (!d) return;
                    const selectedDate = new Date(d);
                    selectedDate.setHours(0, 0, 0, 0);
                    setDate(selectedDate);
                  }}
                  disabled={disabledDays}
                  initialFocus
                  locale={es}
                />
              </PopoverContent>
            </Popover>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>
              Disponibilidad para{' '}
              {date ? format(date, 'PPP', { locale: es }) : '...'}
            </CardTitle>
            <CardDescription>
              Seleccione un horario para continuar con su reserva.
            </CardDescription>
          </CardHeader>
          <CardContent className="pr-2">
            {date ? (
              <ScrollArea className="h-[350px] w-full">
                <div className="space-y-4 pr-4">
                  {courtTimeSlots.map((time) => {
                    const isBooked = bookedSlotsForSelectedDate.includes(time);
                    return (
                       <div key={time} className="flex items-center justify-between rounded-lg border p-3">
                        <div className="flex items-center gap-4">
                          <Clock className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{time}</p>
                            <div className="flex items-center gap-2 text-sm">
                              <Circle
                                className={cn(
                                  'h-3 w-3',
                                  isBooked ? 'fill-red-500 text-red-500' : 'fill-green-500 text-green-500'
                                )}
                              />
                              <span
                                className={cn(
                                  isBooked ? 'text-red-500' : 'text-green-500'
                                )}
                              >
                                {isBooked ? 'Ocupado' : 'Libre'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => handleTimeSelect(time, isBooked)}
                          disabled={isBooked}
                        >
                          Reservar
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            ) : (
              <p className="text-muted-foreground text-center pt-16">
                Por favor, seleccione una fecha para ver los horarios.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={!!selectedTime} onOpenChange={() => setSelectedTime(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar y Pagar Reserva</DialogTitle>
            <DialogDescription>
              Está a punto de reservar la cancha para el{' '}
              {date ? format(date, 'PPP', { locale: es }) : ''} a las{' '}
              {selectedTime}. <br />
              El costo de la reserva es de{' '}
              <span className="font-bold">
                Q{reservationCost.toFixed(2)}
              </span>
              .
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleBookingSubmit}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre de quien reserva</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="name" value={user?.name || ''} readOnly className="pl-9 bg-muted/50" />
                </div>
              </div>

               <Card className="p-4 bg-accent/50">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Método de Pago (Datos de Prueba)</Label>
                     <Button variant='default' className="w-full justify-start cursor-default" type="button">
                        <img src="/credit-card-icons/visa.svg" alt="Visa" className="h-6 w-8 mr-2" /> Tarjeta de Crédito/Débito
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="card-holder">Nombre del Titular</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="card-holder" value={user?.name || 'Usuario de Prueba'} readOnly className="pl-9 bg-muted/50" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="card-number">Número de Tarjeta</Label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="card-number" value="4242 4242 4242 4242" readOnly className="pl-9 bg-muted/50" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2 col-span-2">
                      <Label htmlFor="expiry-date">Vencimiento</Label>
                       <div className="relative">
                         <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                         <Input id="expiry-date" value="12/26" readOnly className="pl-9 bg-muted/50" />
                       </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvc">CVC</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="cvc" value="123" readOnly className="pl-9 bg-muted/50" />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setSelectedTime(null)}
              >
                Cancelar
              </Button>
              <Button type="submit">Pagar y Confirmar</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={showConfirmationModal}
        onOpenChange={setShowConfirmationModal}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="text-green-500 h-6 w-6" /> ¡Reserva y Pago
              Exitosos!
            </DialogTitle>
            <DialogDescription>
              Su reserva ha sido confirmada y el pago ha sido procesado. Hemos
              enviado los detalles a su correo electrónico.
            </DialogDescription>
          </DialogHeader>
          <div className="my-4 space-y-2 text-sm">
            <p>
              <strong>Nombre:</strong> {bookingDetails?.name}
            </p>
            <p>
              <strong>Fecha:</strong>{' '}
              {bookingDetails
                ? format(bookingDetails.date, 'PPP', { locale: es })
                : ''}
            </p>
            <p>
              <strong>Hora:</strong> {bookingDetails?.time}
            </p>
            <p>
              <strong>Monto Pagado:</strong> Q{reservationCost.toFixed(2)}
            </p>
            <p>
              <strong>ID de Transacción:</strong> {bookingDetails?.transactionId}
            </p>
          </div>
          <DialogFooter className="sm:justify-between gap-2">
             <Button variant="secondary" onClick={() => setShowConfirmationModal(false)}>
              Cerrar
            </Button>
            <Button onClick={handleDownloadReceipt}>
              <Download className="mr-2 h-4 w-4" />
              Descargar Comprobante
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {user?.role === 'admin' && (
        <Dialog open={showAdminList} onOpenChange={setShowAdminList}>
            <DialogTrigger asChild>
                 <Button className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg" size="icon">
                    <List className="h-8 w-8" />
                    <span className="sr-only">Ver listado de reservas</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
                 <AdminReservationList reservations={reservations} />
            </DialogContent>
        </Dialog>
      )}
    </>
  );
}
