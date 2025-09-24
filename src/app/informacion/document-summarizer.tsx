'use client';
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
import { municipalDocuments } from '@/lib/data';
import { Download } from 'lucide-react';

export default function DocumentSummarizer() {
  return (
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
          <CardFooter>
            <Button variant="outline" asChild className="w-full">
              <a href={doc.downloadUrl}>
                <Download className="mr-2 h-4 w-4" />
                Descargar Documento
              </a>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
