'use client';
import { useState } from 'react';
import { addDays, format, isBefore, startOfToday, isEqual } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar as CalendarIcon, CheckCircle, User, Mail } from 'lucide-react';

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


export default function ReservasPage() {
  const { toast } = useToast();
  const [date, setDate] = useState<Date | undefined>(addDays(new Date(), 1));
  const [reservations, setReservations] = useState<Reservation[]>(existingReservations);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<Reservation | null>(null);

  const today = startOfToday();
  const disabledDays = [{ before: addDays(today, 1) }];

  const bookedSlotsForSelectedDate = date
    ? reservations
        .filter((r) => isEqual(r.date, date))
        .map((r) => r.time)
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
      title: 'Reserva Confirmada',
      description: `Su reserva para el ${format(date, 'PPP', { locale: es })} a las ${selectedTime} ha sido creada.`,
    });
  };

  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Reserva de la Cancha Municipal</h1>
        <p className="text-muted-foreground">
          Seleccione una fecha y hora para su reserva.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                  {date ? format(date, 'PPP', { locale: es }) : <span>Seleccione una fecha</span>}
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
                <CardTitle>Horarios Disponibles para {date ? format(date, 'PPP', { locale: es }) : '...'}</CardTitle>
            </CardHeader>
            <CardContent>
                {date ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {courtTimeSlots.map((time) => {
                            const isBooked = bookedSlotsForSelectedDate.includes(time);
                            return (
                                <Button
                                    key={time}
                                    variant={isBooked ? "destructive" : "outline"}
                                    disabled={isBooked}
                                    onClick={() => handleTimeSelect(time)}
                                >
                                    {time}
                                </Button>
                            );
                        })}
                    </div>
                ) : (
                    <p className="text-muted-foreground">Por favor, seleccione una fecha para ver los horarios.</p>
                )}
            </CardContent>
        </Card>
      </div>

      <Dialog open={!!selectedTime} onOpenChange={() => setSelectedTime(null)}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Confirmar Reserva</DialogTitle>
                <DialogDescription>
                    Está a punto de reservar la cancha para el {date ? format(date, 'PPP', { locale: es }) : ''} a las {selectedTime}.
                </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleBookingSubmit}>
                <div className="space-y-4 py-4">
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="name" name="name" placeholder="Nombre completo" required className="pl-9" />
                    </div>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="email" name="email" type="email" placeholder="Correo electrónico" required className="pl-9" />
                    </div>
                </div>
                <DialogFooter>
                    <Button type="button" variant="ghost" onClick={() => setSelectedTime(null)}>Cancelar</Button>
                    <Button type="submit">Confirmar Reserva</Button>
                </DialogFooter>
            </form>
        </DialogContent>
      </Dialog>
      
      <Dialog open={showConfirmationModal} onOpenChange={setShowConfirmationModal}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                    <CheckCircle className="text-green-500 h-6 w-6" /> ¡Reserva Exitosa!
                </DialogTitle>
                <DialogDescription>
                    Su reserva ha sido confirmada. Hemos enviado los detalles a su correo electrónico.
                </DialogDescription>
            </DialogHeader>
            <div className="my-4 space-y-2">
                <p><strong>Nombre:</strong> {bookingDetails?.name}</p>
                <p><strong>Fecha:</strong> {bookingDetails ? format(bookingDetails.date, 'PPP', { locale: es }) : ''}</p>
                <p><strong>Hora:</strong> {bookingDetails?.time}</p>
            </div>
            <DialogFooter>
                <Button onClick={() => setShowConfirmationModal(false)}>Cerrar</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
