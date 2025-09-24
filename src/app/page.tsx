import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CreditCard, CalendarDays, FileText, ArrowRight } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-municipal');
  const paymentsImage = PlaceHolderImages.find((img) => img.id === 'payments-card');
  const reservationsImage = PlaceHolderImages.find((img) => img.id === 'reservations-card');
  const informationImage = PlaceHolderImages.find((img) => img.id === 'information-card');

  const services = [
    {
      href: '/pagos',
      icon: <CreditCard className="h-8 w-8 text-primary" />,
      title: 'Pagos Electrónicos',
      description: 'Realice sus pagos de canon de agua y boleto de ornato de forma segura y rápida.',
      image: paymentsImage,
    },
    {
      href: '/reservas',
      icon: <CalendarDays className="h-8 w-8 text-primary" />,
      title: 'Gestión de Reservas',
      description: 'Reserve la cancha municipal consultando la disponibilidad en tiempo real.',
      image: reservationsImage,
    },
    {
      href: '/informacion',
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: 'Información Pública',
      description: 'Acceda a documentos, normativas, y formularios importantes de la municipalidad.',
      image: informationImage,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="relative w-full h-[40vh] md:h-[50vh]">
          {heroImage && (
             <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight font-headline">
              Bienvenido al Hub Municipal
            </h1>
            <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl">
              Su portal centralizado para todos los servicios y trámites municipales.
            </p>
          </div>
        </section>

        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">Nuestros Servicios</h2>
              <p className="mt-2 text-lg text-muted-foreground">
                Simplificamos su interacción con la municipalidad.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Card key={service.title} className="flex flex-col overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-2xl">
                   {service.image && (
                    <div className="relative h-48 w-full">
                       <Image
                        src={service.image.imageUrl}
                        alt={service.image.description}
                        fill
                        className="object-cover"
                        data-ai-hint={service.image.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      {service.icon}
                      <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription>{service.description}</CardDescription>
                  </CardContent>
                  <div className="p-6 pt-0">
                    <Button asChild className="w-full">
                      <Link href={service.href}>
                        Ir ahora <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
