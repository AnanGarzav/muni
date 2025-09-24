import DocumentSummarizer from './document-summarizer';

export default function InformacionPage() {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Información Pública</h1>
        <p className="text-muted-foreground">
          Acceda a reglamentos, acuerdos, presupuestos y formularios municipales.
        </p>
      </div>
      <DocumentSummarizer />
    </>
  );
}
