
'use client';
import { useContext } from 'react';
import DocumentSummarizer from './document-summarizer';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { UserContext } from '@/components/main-layout';

export default function InformacionPage() {
  const { user } = useContext(UserContext);

  return (
    <>
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-3xl font-bold font-headline">Información Pública</h1>
          <p className="text-muted-foreground">
            Acceda a reglamentos, acuerdos, presupuestos y formularios municipales.
          </p>
        </div>
        {user?.role === 'admin' && (
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Crear Nuevo
          </Button>
        )}
      </div>
      <DocumentSummarizer />
    </>
  );
}
