'use client';
import React, { useState } from 'react';
import { addDays, format, isBefore, startOfToday, isEqual } from 'date-fns';
import { es } from 'date-fns/locale';
import {
  Calendar as CalendarIcon,
  CheckCircle,
  User,
  Mail,
  Clock,
  CircleDot,
  Circle,
  CreditCard,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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

  const today = startOfToday();
  const disabledDays = [{ before: addDays(today, 1) }];
  const reservationCost = 35.0;

  const bookedSlotsForSelectedDate = date
    ? reservations.filter((r) => isEqual(r.date, date)).map((r) => r.time)
    : [];

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!date || !selectedTime) return;

    const formData = new FormData(e.currentTarget);
    const newBooking: Reservation = {
      date,
      time: selectedTime,
      name: formData.get('name') as string,
      email: formData.get('email') as string,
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

  const ClockFace = () => {
    const radius = 140; // Radio del reloj
    const center = 160; // Centro del contenedor (la mitad del ancho/alto de 320px)

    return (
      <div className="relative w-80 h-80 mx-auto">
        {courtTimeSlots.map((time, index) => {
          const isBooked = bookedSlotsForSelectedDate.includes(time);
          const angle = (index / courtTimeSlots.length) * 360 - 90; // -90 para empezar desde la parte superior
          const x = center + radius * Math.cos((angle * Math.PI) / 180);
          const y = center + radius * Math.sin((angle * Math.PI) / 180);

          return (
            <div
              key={time}
              className="absolute w-24 h-12 group"
              style={{
                left: `${x - 48}px`, // 48 es la mitad del ancho del slot
                top: `${y - 24}px`,  // 24 es la mitad del alto del slot
              }}
            >
              <div
                className={cn(
                  "w-full h-full rounded-lg flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 shadow-md",
                  isBooked ? 'bg-red-200 text-red-800 cursor-not-allowed' : 'bg-green-200 text-green-800 cursor-pointer',
                )}
              >
                <span className="font-bold text-sm z-10">{time}</span>
                {!isBooked && (
                  <div className="absolute inset-0 bg-black/60 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => handleTimeSelect(time)}
                      className="h-8"
                    >
                      Reservar
                    </Button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center w-24 h-24 bg-background border-2 border-primary rounded-full shadow-inner">
            <Clock className="w-8 h-8 text-primary" />
        </div>
      </div>
    );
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
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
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
          </CardHeader>
          <CardContent className="min-h-[350px]">
            {date ? (
              <ClockFace />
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
                <Label htmlFor="name">Nombre Completo</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="name"
                    name="name"
                    placeholder="Nombre completo"
                    required
                    className="pl-9"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Correo electrónico"
                    required
                    className="pl-9"
                  />
                </div>
              </div>
              <Separator />
              <div className="space-y-2">
                <Label>Método de Pago</Label>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="outline" className="w-full justify-start">
                    <img src="/credit-card-icons/visa.svg" alt="Visa" className="h-6 w-8 mr-2" /> Tarjeta de Crédito/Débito
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <img
                      src="/credit-card-icons/bank.svg"
                      alt="Bank"
                      className="h-6 w-8 mr-2"
                    />{' '}
                    Transferencia
                  </Button>
                </div>
              </div>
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
