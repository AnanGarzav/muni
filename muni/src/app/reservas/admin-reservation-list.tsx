
'use client';
import { format, parse } from 'date-fns';
import { es } from 'date-fns/locale';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Reservation } from '@/lib/data';

export const AdminReservationList = ({ reservations }: { reservations: Reservation[] }) => {
    const sortedReservations = [...reservations].sort((a, b) => {
        const dateA = a.date.getTime();
        const dateB = b.date.getTime();
        if (dateA !== dateB) {
            return dateA - dateB;
        }
        const timeA = parse(a.time, 'h:mm a', new Date());
        const timeB = parse(b.time, 'h:mm a', new Date());
        return timeA.getTime() - timeB.getTime();
    });

  return (
    <Card>
      <CardContent className='pt-6'>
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
