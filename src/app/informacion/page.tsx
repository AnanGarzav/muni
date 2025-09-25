'use client';
import { useContext } from 'react';
import DocumentSummarizer from './document-summarizer';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import { UserContext } from '@/components/main-layout';

export default function InformacionPage() {
  const { userRole } = useContext(UserContext);

  return (
    <>
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-3xl font-bold font-headline">Información Pública</h1>
          <p className="text-muted-foreground">
            Acceda a reglamentos, acuerdos, presupuestos y formularios municipales.
          </p>
        </div>
        {userRole === 'admin' && (
          <Button>
            <Upload className="mr-2 h-4 w-4" />
            Subir Documento
          </Button>
        )}
      </div>
      <DocumentSummarizer />
    </>
  );
}
