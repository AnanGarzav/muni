'use client';
import { useState, useEffect } from 'react';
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
import { Droplets, Flower2, Download, CheckCircle, User, Calculator, CreditCard, Calendar, Lock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type PaymentType = 'agua' | 'ornato';

const ornatoOptions = [
    { value: '4.00', label: 'Q4.00 (Primer DPI o ingresos hasta Q500)' },
    { value: '10.00', label: 'Q10.00 (Ingresos de Q500.01 a Q1,000)' },
    { value: '15.00', label: 'Q15.00 (Ingresos de Q1,000.01 a Q3,000)' },
    { value: '50.00', label: 'Q50.00 (Ingresos de Q3,000.01 a Q6,000)' },
    { value: '75.00', label: 'Q75.00 (Ingresos de Q6,000.01 a Q9,000)' },
    { value: '100.00', label: 'Q100.00 (Ingresos de Q9,000.01 a Q12,000)' },
    { value: '150.00', label: 'Q150.00 (Ingresos de más de Q12,000.01)' },
];

function getOrnatoAmount(salary: number): string {
    if (salary <= 500) return '4.00';
    if (salary <= 1000) return '10.00';
    if (salary <= 3000) return '15.00';
    if (salary <= 6000) return '50.00';
    if (salary <= 9000) return '75.00';
    if (salary <= 12000) return '100.00';
    return '150.00';
}

const OrnatoCalculator = ({ onAmountCalculated }: { onAmountCalculated: (amount: string, isFirstDPI?: boolean) => void }) => {
    const [salary, setSalary] = useState('');
    const [isFirstDPI, setIsFirstDPI] = useState(false);
    const [result, setResult] = useState<{ amount: string, message: string } | null>(null);

    useEffect(() => {
        if(isFirstDPI) {
            const amount = '4.00';
            const message = `Le corresponde pagar: Q${amount}. (PRIMER DPI)`;
            setResult({ amount, message });
            onAmountCalculated(amount, true);
        } else {
            if (result && result.message.includes('PRIMER DPI')) {
                 setResult(null);
            }
             onAmountCalculated('', false);
        }
    }, [isFirstDPI, onAmountCalculated, result]);


    const handleCalculate = () => {
        let amount = '0.00';
        if (isFirstDPI) {
            amount = '4.00';
        } else {
            const salaryAmount = parseFloat(salary);
            if (!isNaN(salaryAmount) && salaryAmount > 0) {
                amount = getOrnatoAmount(salaryAmount);
            } else {
                 setResult({ amount: '0.00', message: 'Por favor, ingrese un salario válido.'});
                 return;
            }
        }
        
        const recommendedOption = ornatoOptions.find(opt => opt.value === amount);
        const message = `Le corresponde pagar: Q${amount}. ${recommendedOption ? `(${recommendedOption.label.split(' (')[1]}` : ''}`;
        setResult({ amount, message });
        onAmountCalculated(amount, false);
    };
    
    return (
        <Card className="mb-6 bg-accent/50 border-primary/20">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <Calculator className="h-6 w-6 text-primary" />
                    <CardTitle>Calculadora de Boleto de Ornato</CardTitle>
                </div>
                <CardDescription>
                    Utilice esta herramienta para determinar el monto a pagar.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                    <Checkbox id="first-dpi" checked={isFirstDPI} onCheckedChange={(checked) => {
                        const isChecked = Boolean(checked)
                        setIsFirstDPI(isChecked)
                        if(isChecked){
                            onAmountCalculated('4.00', true)
                        } else {
                            onAmountCalculated('')
                        }
                    }} />
                    <Label htmlFor="first-dpi" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        PRIMER DPI
                    </Label>
                </div>
                {!isFirstDPI && (
                    <div className="space-y-2">
                        <Label htmlFor="salary">Ingreso Mensual (Q)</Label>
                        <Input
                            id="salary"
                            type="number"
                            placeholder="Ej: 3500.00"
                            value={salary}
                            onChange={(e) => setSalary(e.target.value)}
                            disabled={isFirstDPI}
                        />
                    </div>
                )}
                 <Button onClick={handleCalculate} className="w-full" disabled={isFirstDPI}>Calcular Monto</Button>
                {result && (
                     <Alert>
                        <AlertTitle>Monto Sugerido</AlertTitle>
                        <AlertDescription>{result.message}</AlertDescription>
                    </Alert>
                )}
            </CardContent>
        </Card>
    );
};

const AguaCalculator = ({ onAmountCalculated }: { onAmountCalculated: (amount: string) => void }) => {
    const [consumption, setConsumption] = useState('');
    const [result, setResult] = useState<{ amount: string, message: string } | null>(null);
    const baseFee = 25.00;
    const ratePerCubicMeter = 2.75;

    const handleCalculate = () => {
        const consumptionValue = parseFloat(consumption);
        if (isNaN(consumptionValue) || consumptionValue < 0) {
            setResult({ amount: '0.00', message: 'Por favor, ingrese un consumo válido.' });
            onAmountCalculated('');
            return;
        }

        const totalAmount = baseFee + (consumptionValue * ratePerCubicMeter);
        const message = `Su total a pagar es de Q${totalAmount.toFixed(2)} (Q${baseFee.toFixed(2)} de tarifa base + Q${(consumptionValue * ratePerCubicMeter).toFixed(2)} por consumo).`;
        setResult({ amount: totalAmount.toFixed(2), message });
        onAmountCalculated(totalAmount.toFixed(2));
    };

    return (
        <Card className="mb-6 bg-accent/50 border-primary/20">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <Calculator className="h-6 w-6 text-primary" />
                    <CardTitle>Calculadora de Canon de Agua</CardTitle>
                </div>
                <CardDescription>
                    Ingrese su consumo en metros cúbicos (m³) para calcular el monto.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="consumption">Consumo en metros cúbicos (m³)</Label>
                    <Input
                        id="consumption"
                        type="number"
                        placeholder="Ej: 15"
                        value={consumption}
                        onChange={(e) => setConsumption(e.target.value)}
                    />
                </div>
                <Button onClick={handleCalculate} className="w-full">Calcular Monto</Button>
                {result && (
                    <Alert>
                        <AlertTitle>Total a Pagar</AlertTitle>
                        <AlertDescription>{result.message}</AlertDescription>
                    </Alert>
                )}
            </CardContent>
        </Card>
    );
};


export default function PagosPage() {
  const { toast } = useToast();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState<{type: string, amount: string, name: string} | null>(null);
  const [ornatoPaymentAmount, setOrnatoPaymentAmount] = useState<string>('');
  const [aguaPaymentAmount, setAguaPaymentAmount] = useState<string>('');

  const handlePayment = (e: React.FormEvent<HTMLFormElement>, type: PaymentType) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    let amount = '';

    if (type === 'ornato') {
        amount = ornatoPaymentAmount;
    } else {
        amount = aguaPaymentAmount;
    }

    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
        toast({
            title: "Error en el monto",
            description: "Por favor, ingrese, seleccione o calcule un monto válido.",
            variant: "destructive",
        })
        return;
    }

    setPaymentDetails({
        type: type === 'agua' ? 'Canon de Agua' : 'Boleto de Ornato',
        amount,
        name,
    });
    setShowConfirmation(true);
  };
  
  const PaymentForm = ({ type }: { type: PaymentType }) => (
    <form onSubmit={(e) => handlePayment(e, type)}>
      <CardContent className="space-y-4">
        <div className="space-y-2">
            <Label htmlFor="name">Nombre Completo</Label>
            <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="name" name="name" placeholder="Ingrese su nombre completo" required className="pl-9" />
            </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="id-ciudadano">{type === 'ornato' ? 'DPI' : 'Número de Contador'}</Label>
          <Input id="id-ciudadano" placeholder={type === 'ornato' ? 'Ej: 1234 56789 0101' : 'Ej: 05-2024-12345'} required />
        </div>
        
        {type === 'agua' ? (
             <div className="space-y-2">
                <Label htmlFor="amount">Monto a Pagar (Q)</Label>
                <Input 
                    id="amount" 
                    name="amount" 
                    type="number" 
                    placeholder="0.00" 
                    required 
                    step="0.01"
                    value={aguaPaymentAmount}
                    readOnly
                    className="bg-muted/50"
                />
            </div>
        ) : (
            <div className="space-y-2">
                <Label htmlFor="amount-select">Monto del Boleto de Ornato (Q)</Label>
                <Select required value={ornatoPaymentAmount} onValueChange={setOrnatoPaymentAmount}>
                    <SelectTrigger id="amount-select">
                        <SelectValue placeholder="Seleccione el monto a pagar" />
                    </SelectTrigger>
                    <SelectContent>
                        {ornatoOptions.map(option => (
                            <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        )}

        <Card className="p-4 bg-accent/50">
            <Label className="mb-4 block">Método de Pago (Datos de Prueba)</Label>
            <div className="space-y-4">
                <Button variant='default' className="w-full justify-start cursor-default" type="button">
                    <img src="/credit-card-icons/visa.svg" alt="Visa" className="h-6 w-8 mr-2" /> Tarjeta de Crédito/Débito
                </Button>
              <div className="space-y-2">
                <Label htmlFor="card-holder">Nombre del Titular</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="card-holder" placeholder="Nombre completo en la tarjeta" required className="pl-9" value="Juan Perez (Prueba)" readOnly />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="card-number">Número de Tarjeta</Label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="card-number" placeholder="0000 0000 0000 0000" required className="pl-9" value="4242 4242 4242 4242" readOnly />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2 col-span-2">
                  <Label htmlFor="expiry-date">Vencimiento</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="expiry-date" placeholder="MM/AA" required className="pl-9" value="12/26" readOnly />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="cvc" placeholder="123" required className="pl-9" value="123" readOnly />
                  </div>
                </div>
              </div>
            </div>
        </Card>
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
          <AguaCalculator onAmountCalculated={setAguaPaymentAmount} />
          <Card>
            <CardHeader>
              <CardTitle>Pago de Canon de Agua</CardTitle>
              <CardDescription>
                Complete el formulario para realizar el pago.
              </CardDescription>
            </CardHeader>
            <PaymentForm type="agua" />
          </Card>
        </TabsContent>
        <TabsContent value="ornato">
          <OrnatoCalculator onAmountCalculated={(amount, isFirstDPI) => {
              if (isFirstDPI) {
                setOrnatoPaymentAmount(amount);
              } else if (ornatoPaymentAmount !== amount) {
                setOrnatoPaymentAmount(amount);
              }
          }} />
          <Card>
            <CardHeader>
              <CardTitle>Pago de Boleto de Ornato</CardTitle>
              <CardDescription>
                Seleccione el monto que le corresponde, ingrese sus datos y realice el pago.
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
              Su pago a nombre de <span className="font-bold">{paymentDetails?.name}</span> ha sido procesado correctamente.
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
