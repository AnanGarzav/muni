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
import jsPDF from 'jspdf';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { waterBills } from '@/lib/data';

type PaymentType = 'agua' | 'ornato';
type PaymentDetails = {
    type: string,
    amount: string,
    name: string,
    idNumber: string,
    transactionId: string
};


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
                        setIsFirstDPI(isChecked);
                        if (isChecked) {
                            onAmountCalculated('4.00', true);
                            setResult({amount: '4.00', message: 'Le corresponde pagar: Q4.00. (PRIMER DPI)'});
                        } else {
                            onAmountCalculated('');
                            setResult(null);
                        }
                    }} />
                    <Label htmlFor="first-dpi" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        PRIMER DPI
                    </Label>
                </div>
                {!isFirstDPI && (
                    <>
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
                        <Button onClick={handleCalculate} className="w-full" disabled={isFirstDPI}>Calcular Monto</Button>
                    </>
                )}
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

export default function PagosPage() {
  const { toast } = useToast();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails | null>(null);
  
  const [ornatoPaymentAmount, setOrnatoPaymentAmount] = useState<string>('');
  
  const [aguaMeterNumber, setAguaMeterNumber] = useState('');
  const [aguaPaymentAmount, setAguaPaymentAmount] = useState<string>('');
  const [aguaHolderName, setAguaHolderName] = useState('');

  const handleSearchBill = () => {
    if(!aguaMeterNumber) {
        toast({ title: "Error", description: "Por favor ingrese un número de contador.", variant: "destructive" });
        return;
    }
    const bill = waterBills.find(b => b.meterNumber === aguaMeterNumber && b.status === 'pendiente');
    if (bill) {
        setAguaPaymentAmount(bill.amount.toFixed(2));
        setAguaHolderName(bill.name);
        toast({ title: "Factura Encontrada", description: `Se encontró una factura para ${bill.name} por un monto de Q${bill.amount.toFixed(2)}.`});
    } else {
        toast({ title: "Sin Deuda", description: "No se encontró una factura pendiente para este número de contador.", variant: "default" });
        setAguaPaymentAmount('');
        setAguaHolderName('');
    }
  };


  const handlePayment = (e: React.FormEvent<HTMLFormElement>, type: PaymentType) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const idNumber = formData.get('id-ciudadano') as string;
    let amount = '';

    if (type === 'ornato') {
        amount = ornatoPaymentAmount;
    } else {
        amount = aguaPaymentAmount;
    }

    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
        toast({
            title: "Error en el monto",
            description: type === 'agua' ? "Consulte un número de contador válido con deuda pendiente." : "Por favor, seleccione o calcule un monto válido.",
            variant: "destructive",
        })
        return;
    }

    setPaymentDetails({
        type: type === 'agua' ? 'Canon de Agua' : 'Boleto de Ornato',
        amount,
        name,
        idNumber,
        transactionId: (Math.random() * 1000000000).toFixed(0)
    });
    setShowConfirmation(true);
  };

  const handleDownloadReceipt = () => {
    if (!paymentDetails) return;

    const doc = new jsPDF();
    
    doc.setFontSize(18);
    doc.text("Comprobante de Pago", 105, 20, { align: 'center' });

    doc.setFontSize(12);
    doc.text(`Gracias por su pago, ${paymentDetails.name}.`, 14, 40);
    doc.text(`Su pago para "${paymentDetails.type}" ha sido procesado exitosamente.`, 14, 48);

    doc.setFontSize(14);
    doc.text("Detalles del Contribuyente", 14, 65);
    doc.line(14, 66, 200, 66);
    doc.setFontSize(12);
    doc.text(`Nombre: ${paymentDetails.name}`, 14, 75);
    doc.text(`Identificación (${paymentDetails.type === 'Canon de Agua' ? 'No. Contador' : 'DPI'}): ${paymentDetails.idNumber}`, 14, 82);
    
    doc.setFontSize(14);
    doc.text("Detalles del Pago", 14, 98);
    doc.line(14, 99, 200, 99);
    doc.setFontSize(12);
    doc.text(`Monto Pagado: Q${parseFloat(paymentDetails.amount).toFixed(2)}`, 14, 108);
    doc.text(`ID de Transacción: ${paymentDetails.transactionId}`, 14, 115);
    doc.text(`Fecha de Transacción: ${format(new Date(), 'PPP p', { locale: es })}`, 14, 122);
    doc.text("Método de Pago: Tarjeta de Crédito/Débito (Prueba)", 14, 129);

    doc.setFontSize(10);
    doc.text("Municipalidad de Ipala", 105, 150, { align: 'center' });

    doc.save(`comprobante-${paymentDetails.type.toLowerCase().replace(' ', '_')}-${paymentDetails.transactionId}.pdf`);
  };
  
  const PaymentForm = ({ type }: { type: PaymentType }) => (
    <form onSubmit={(e) => handlePayment(e, type)}>
      <CardContent className="space-y-4">
        {type === 'agua' ? (
          <>
            <div className="space-y-2">
                <Label htmlFor="id-ciudadano">Número de Contador</Label>
                <div className="flex gap-2">
                    <Input id="id-ciudadano" name="id-ciudadano" placeholder="Ej: 05-2024-12345" required value={aguaMeterNumber} onChange={(e) => setAguaMeterNumber(e.target.value)} />
                    <Button type="button" onClick={handleSearchBill}>Consultar</Button>
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="name">Nombre Completo</Label>
                <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="name" name="name" placeholder="Nombre del titular de la factura" required className="pl-9 bg-muted/50" value={aguaHolderName} readOnly />
                </div>
            </div>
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
                    className="bg-muted/50 font-bold text-lg"
                />
            </div>
          </>
        ) : (
            <>
                <div className="space-y-2">
                    <Label htmlFor="name">Nombre Completo</Label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="name" name="name" placeholder="Ingrese su nombre completo" required className="pl-9" />
                    </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="id-ciudadano">DPI</Label>
                  <Input id="id-ciudadano" name="id-ciudadano" placeholder="Ej: 1234 56789 0101" required />
                </div>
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
            </>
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
                  <Input id="card-holder" placeholder="Nombre completo en la tarjeta" required className="pl-9" defaultValue="Juan Perez (Prueba)" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="card-number">Número de Tarjeta</Label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="card-number" placeholder="0000 0000 0000 0000" required className="pl-9" defaultValue="4242 4242 4242 4242" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2 col-span-2">
                  <Label htmlFor="expiry-date">Vencimiento</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="expiry-date" placeholder="MM/AA" required className="pl-9" defaultValue="12/26" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="cvc" placeholder="123" required className="pl-9" defaultValue="123" />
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
          <Card>
            <CardHeader>
              <CardTitle>Pago de Canon de Agua</CardTitle>
              <CardDescription>
                Ingrese su número de contador para consultar su deuda y realizar el pago.
              </CardDescription>
            </CardHeader>
            <PaymentForm type="agua" />
          </Card>
        </TabsContent>
        <TabsContent value="ornato">
          <OrnatoCalculator onAmountCalculated={(amount, isFirstDPI) => {
              if (ornatoPaymentAmount !== amount) {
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
            <p><strong>ID de Transacción:</strong> {paymentDetails?.transactionId}</p>
          </div>
          <DialogFooter className="sm:justify-between gap-2">
             <Button variant="secondary" onClick={() => setShowConfirmation(false)}>Cerrar</Button>
            <Button onClick={handleDownloadReceipt}>
              <Download className="mr-2 h-4 w-4" />
              Descargar Comprobante
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <div className="hidden">
        <img src="/credit-card-icons/visa.svg" alt="Visa"/>
      </div>
    </>
  );
}
