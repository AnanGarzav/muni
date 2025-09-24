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
import { Droplets, Flower2, Download, CheckCircle, Calculator } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Checkbox } from '@/components/ui/checkbox';

type PaymentType = 'agua' | 'ornato';

const calculateOrnato = (salary: number): number => {
  if (salary <= 500) return 4;
  if (salary <= 1000) return 10;
  if (salary <= 3000) return 15;
  if (salary <= 6000) return 50;
  if (salary <= 9000) return 75;
  if (salary <= 12000) return 100;
  return 150;
};


export default function PagosPage() {
  const { toast } = useToast();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState<{type: string, amount: string} | null>(null);
  const [showCalculator, setShowCalculator] = useState(false);
  const [salary, setSalary] = useState('');
  const [ornatoAmount, setOrnatoAmount] = useState<number | null>(null);
  const [isFirstDpi, setIsFirstDpi] = useState(false);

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
  
  const handleCalculateOrnato = () => {
    if (isFirstDpi) {
        setOrnatoAmount(4);
        return;
    }

    const salaryValue = parseFloat(salary);
    if (isNaN(salaryValue) || salaryValue < 0) {
      setOrnatoAmount(null);
      toast({
        title: "Error en el salario",
        description: "Por favor, ingrese un salario válido.",
        variant: "destructive",
      });
      return;
    }
    setOrnatoAmount(calculateOrnato(salaryValue));
  };

  const PaymentForm = ({ type }: { type: PaymentType }) => (
    <form onSubmit={(e) => handlePayment(e, type)}>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="id-ciudadano">{type === 'ornato' ? 'DPI' : 'ID de Ciudadano'}</Label>
          <Input id="id-ciudadano" placeholder={type === 'ornato' ? 'Ej: 1234 56789 0101' : 'Ej: 1234-5678-90123'} required />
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
          <Card className="mb-6">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-5 w-5" />
                    Cálculo de Boleto de Ornato
                </CardTitle>
                <CardDescription>
                    Ingrese su salario mensual para saber qué monto le corresponde pagar o marque si es su primer DPI.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                    <Checkbox id="first-dpi" checked={isFirstDpi} onCheckedChange={(checked) => setIsFirstDpi(!!checked)} />
                    <label
                        htmlFor="first-dpi"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        Es mi primer DPI
                    </label>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="salary">Ingreso Mensual (Q)</Label>
                    <Input 
                        id="salary" 
                        name="salary" 
                        type="number" 
                        placeholder="3500.00" 
                        step="0.01" 
                        value={salary}
                        onChange={(e) => setSalary(e.target.value)}
                        disabled={isFirstDpi}
                    />
                </div>
                 {ornatoAmount !== null && (
                    <Alert>
                        <AlertTitle>Monto Calculado</AlertTitle>
                        <AlertDescription>
                            El monto de su boleto de ornato es: <span className="font-bold">Q{ornatoAmount.toFixed(2)}</span>
                        </AlertDescription>
                    </Alert>
                )}
            </CardContent>
            <CardFooter>
                <Button className="w-full" onClick={handleCalculateOrnato}>
                    Calcular Monto
                </Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Pago de Boleto de Ornato</CardTitle>
              <CardDescription>
                Ingrese su DPI y el monto correspondiente.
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

    