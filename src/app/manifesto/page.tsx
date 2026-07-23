import type { Metadata } from 'next';
import { Badge } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Manifesto',
  description:
    'O manifesto que define a visão e os princípios do Cyborg Snayper Universal.',
};

export default function ManifestoPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <Badge variant="outline">Documento</Badge>
        <h1 className="mt-4 text-4xl font-bold tracking-tight">Manifesto</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          [Placeholder] A visão e os princípios que norteiam o Cyborg Snayper
          Universal.
        </p>
        <div className="mt-12 space-y-6">
          <p className="text-muted-foreground">
            [Conteúdo do manifesto será inserido aqui.]
          </p>
        </div>
      </div>
    </div>
  );
}