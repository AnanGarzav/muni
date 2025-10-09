
'use client';
import { useContext, useState } from 'react';
import DocumentSummarizer from './document-summarizer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { PlusCircle } from 'lucide-react';
import { UserContext } from '@/components/main-layout';
import { useToast } from '@/hooks/use-toast';
import { municipalDocuments } from '@/lib/data';

export default function InformacionPage() {
  const { user } = useContext(UserContext);
  const { toast } = useToast();
  const [open, setOpen] = useState(false);

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const category = formData.get('category') as string;
    const downloadUrl = formData.get('downloadUrl') as string;

    const newDoc = {
      id: `doc-00${municipalDocuments.length + 1}`,
      title,
      description,
      category,
      date: new Date().toISOString().split('T')[0],
      downloadUrl: downloadUrl || '#',
    };

    // This is a simulation. In a real app, you'd update the state.
    console.log('Nuevo documento:', newDoc);

    toast({
      title: 'Creación Exitosa',
      description: `El documento "${title}" ha sido creado.`,
    });
    setOpen(false);
  };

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
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Crear Nuevo
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Crear Nuevo Elemento Informativo</DialogTitle>
                <DialogDescription>
                  Complete el formulario para añadir un nuevo documento, anuncio o reglamento.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreate}>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Título</Label>
                    <Input id="title" name="title" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Descripción</Label>
                    <Textarea id="description" name="description" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Categoría</Label>
                    <Select name="category" required>
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Seleccione una categoría" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Trámites">Trámites</SelectItem>
                        <SelectItem value="Proyectos">Proyectos</SelectItem>
                        <SelectItem value="Eventos">Eventos</SelectItem>
                        <SelectItem value="Reglamentos">Reglamentos</SelectItem>
                        <SelectItem value="Anuncios">Anuncios</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="downloadUrl">URL del Documento (Opcional)</Label>
                    <Input id="downloadUrl" name="downloadUrl" placeholder="https://ejemplo.com/documento.pdf" />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
                  <Button type="submit">Guardar</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>
      <DocumentSummarizer />
    </>
  );
}
