'use client';
import { useState } from 'react';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Droplets, Flower2, Download, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type PaymentType = 'agua' | 'ornato';

export default function PagosPage() {
  const { toast } = useToast();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState<{type: string, amount: string} | null>(null);

  const handlePayment = (e: React.FormEvent<HTMLFormElement>, type: PaymentType) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const amount = formData.get('amount') as string;

    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
        toast({
            title: "Error en el monto",
            description: "Por favor, ingrese un monto válido.",
            variant: "destructive",
        })
        return;
    }

    setPaymentDetails({
        type: type === 'agua' ? 'Canon de Agua' : 'Boleto de Ornato',
        amount,
    });
    setShowConfirmation(true);
  };
  
  const PaymentForm = ({ type }: { type: PaymentType }) => (
    <form onSubmit={(e) => handlePayment(e, type)}>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="id-ciudadano">ID de Ciudadano</Label>
          <Input id="id-ciudadano" placeholder="Ej: 1234-5678-90123" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="amount">Monto a Pagar (Q)</Label>
          <Input id="amount" name="amount" type="number" placeholder="0.00" required step="0.01"/>
        </div>
        <div className="space-y-2">
          <Label>Método de Pago</Label>
          <div className="flex flex-col sm:flex-row gap-4">
             <Button variant="outline" className="w-full justify-start">
                <img src="/credit-card-icons/visa.svg" alt="Visa" className="h-6 w-8 mr-2" /> Tarjeta de Crédito/Débito
            </Button>
             <Button variant="outline" className="w-full justify-start">
                <img src="/credit-card-icons/bank.svg" alt="Bank" className="h-6 w-8 mr-2" /> Transferencia Bancaria
            </Button>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" type="submit">
          Pagar Ahora
        </Button>
      </CardFooter>
    </form>
  );

  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Pagos Electrónicos</h1>
        <p className="text-muted-foreground">
          Pague sus servicios municipales de forma rápida y segura.
        </p>
      </div>
      <Tabs defaultValue="agua" className="w-full max-w-2xl mx-auto">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="agua">
            <Droplets className="mr-2 h-4 w-4" />
            Canon de Agua
          </TabsTrigger>
          <TabsTrigger value="ornato">
            <Flower2 className="mr-2 h-4 w-4" />
            Boleto de Ornato
          </TabsTrigger>
        </TabsList>
        <TabsContent value="agua">
          <Card>
            <CardHeader>
              <CardTitle>Pago de Canon de Agua</CardTitle>
              <CardDescription>
                Ingrese su ID y el monto a pagar.
              </CardDescription>
            </CardHeader>
            <PaymentForm type="agua" />
          </Card>
        </TabsContent>
        <TabsContent value="ornato">
          <Card>
            <CardHeader>
              <CardTitle>Pago de Boleto de Ornato</CardTitle>
              <CardDescription>
                Ingrese su ID y el monto correspondiente.
              </CardDescription>
            </CardHeader>
            <PaymentForm type="ornato" />
          </Card>
        </TabsContent>
      </Tabs>
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
                <CheckCircle className="h-6 w-6 text-green-500" />
                <span>¡Pago Exitoso!</span>
            </DialogTitle>
            <DialogDescription>
              Su pago ha sido procesado correctamente.
            </DialogDescription>
          </DialogHeader>
          <div className="my-4 space-y-2">
            <p><strong>Tipo de Pago:</strong> {paymentDetails?.type}</p>
            <p><strong>Monto Pagado:</strong> Q{parseFloat(paymentDetails?.amount || '0').toFixed(2)}</p>
            <p><strong>Fecha:</strong> {new Date().toLocaleDateString('es-GT')}</p>
            <p><strong>ID de Transacción:</strong> {(Math.random() * 1000000000).toFixed(0)}</p>
          </div>
          <DialogFooter className="sm:justify-between gap-2">
             <Button variant="secondary" onClick={() => setShowConfirmation(false)}>Cerrar</Button>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Descargar Comprobante
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <div className="hidden">
        <img src="/credit-card-icons/visa.svg" alt="Visa"/>
        <img src="/credit-card-icons/bank.svg" alt="Bank"/>
      </div>
    </>
  );
}
