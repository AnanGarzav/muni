'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { summarizeMunicipalDocument } from '@/ai/flows/summarize-municipal-documents';
import { municipalDocuments, type MunicipalDocument } from '@/lib/data';
import { Download, Bot, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function DocumentSummarizer() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<MunicipalDocument | null>(null);

  const handleSummarize = async (doc: MunicipalDocument) => {
    setSelectedDoc(doc);
    setIsLoading(true);
    setSummary('');
    try {
      const result = await summarizeMunicipalDocument({ documentContent: doc.content });
      setSummary(result.summary);
    } catch (error) {
      console.error('Error summarizing document:', error);
      setSummary('Ocurrió un error al generar el resumen. Por favor, inténtelo de nuevo.');
      toast({
        title: 'Error de Resumen',
        description: 'No se pudo conectar con el servicio de IA.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {municipalDocuments.map((doc) => (
          <Card key={doc.id} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-start">
                  <CardTitle className="font-headline text-lg mb-2">{doc.title}</CardTitle>
                  <Badge variant="secondary">{doc.category}</Badge>
              </div>
              <CardDescription className="text-xs text-muted-foreground">Publicado: {doc.date}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">{doc.description}</p>
            </CardContent>
            <CardFooter className="flex justify-between gap-2">
              <Button variant="outline" asChild>
                <a href={doc.downloadUrl}>
                  <Download className="mr-2 h-4 w-4" />
                  Descargar
                </a>
              </Button>
              <Button onClick={() => handleSummarize(doc)}>
                <Sparkles className="mr-2 h-4 w-4" />
                Resumir con IA
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedDoc} onOpenChange={() => setSelectedDoc(null)}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-headline">
              <Bot className="h-5 w-5" />
              Resumen del Documento
            </DialogTitle>
            <DialogDescription>{selectedDoc?.title}</DialogDescription>
          </DialogHeader>
          <div className="my-4 prose prose-sm max-w-none dark:prose-invert">
            {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-[75%]" />
              </div>
            ) : (
              <p>{summary}</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
