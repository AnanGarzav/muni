'use client';
import React, { useState } from 'react';
import { addDays, format, isEqual } from 'date-fns';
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
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { courtTimeSlots, existingReservations, Reservation } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

type PaymentMethod = 'card' | 'transfer' | null;

export default function ReservasPage() {
  const { toast } = useToast();
  const [date, setDate] = useState<Date | undefined>(addDays(new Date(), 1));
  const [reservations, setReservations] =
    useState<Reservation[]>(existingReservations);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<Reservation | null>(
    null
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(null);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const disabledDays = [{ before: addDays(today, 1) }];
  const reservationCost = 35.0;

  // Hardcoded user for demonstration purposes
  const loggedInUser = {
    name: 'Usuario de Prueba',
    email: 'usuario@example.com',
  };

  const bookedSlotsForSelectedDate = date
    ? reservations
        .filter((r) => isEqual(new Date(r.date), date))
        .map((r) => r.time)
    : [];

  const handleTimeSelect = (time: string, isBooked: boolean) => {
    if (!isBooked) {
      setSelectedTime(time);
      setPaymentMethod(null); // Reset payment method on new selection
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
    if (!date || !selectedTime) return;
    
    if (!paymentMethod) {
      toast({
        title: 'Error en el pago',
        description: 'Por favor, seleccione un método de pago.',
        variant: 'destructive',
      });
      return;
    }

    const newBooking: Reservation = {
      date,
      time: selectedTime,
      name: loggedInUser.name,
      email: loggedInUser.email,
    };

    setReservations([...reservations, newBooking]);
    setBookingDetails(newBooking);
    setSelectedTime(null);
    setShowConfirmationModal(true);

    toast({
      title: 'Reserva Confirmada y Pagada',
      description: `Su reserva para el ${format(date, 'PPP', {
        locale: es,
      })} a las ${selectedTime} ha sido creada.`,
    });
  };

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
                <Label htmlFor="name">Nombre</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="name" value={loggedInUser.name} readOnly className="pl-9" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Método de Pago</Label>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    type="button"
                    variant={paymentMethod === 'card' ? 'default' : 'outline'}
                    className="w-full justify-start"
                    onClick={() => setPaymentMethod('card')}
                  >
                    <img
                      src="/credit-card-icons/visa.svg"
                      alt="Visa"
                      className="h-6 w-8 mr-2"
                    />
                    Tarjeta de Crédito/Débito
                  </Button>
                  <Button
                    type="button"
                    variant={paymentMethod === 'transfer' ? 'default' : 'outline'}
                    className="w-full justify-start"
                    onClick={() => setPaymentMethod('transfer')}
                  >
                    <img
                      src="/credit-card-icons/bank.svg"
                      alt="Bank"
                      className="h-6 w-8 mr-2"
                    />
                    Transferencia
                  </Button>
                </div>
              </div>

              {paymentMethod === 'card' && (
                <Card className="p-4 bg-accent/50">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="card-holder">Nombre del Titular</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="card-holder" placeholder="Nombre completo en la tarjeta" required className="pl-9" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="card-number">Número de Tarjeta</Label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="card-number" placeholder="0000 0000 0000 0000" required className="pl-9" />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2 col-span-2">
                        <Label htmlFor="expiry-date">Vencimiento</Label>
                         <div className="relative">
                           <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                           <Input id="expiry-date" placeholder="MM/AA" required className="pl-9" />
                         </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvc">CVC</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="cvc" placeholder="123" required className="pl-9" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              )}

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
          <div className="my-4 space-y-2">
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
          </div>
          <DialogFooter>
            <Button onClick={() => setShowConfirmationModal(false)}>
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
