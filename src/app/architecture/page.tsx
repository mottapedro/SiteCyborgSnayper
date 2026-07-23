import type { Metadata } from 'next';
import { Badge } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Architecture',
  description:
    'A arquitetura do Cyborg Snayper Universal — decisões e padrões.',
};

export default function ArchitecturePage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <Badge variant="outline">Sistema</Badge>
        <h1 className="mt-4 text-4xl font-bold tracking-tight">
          Architecture
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          [Placeholder] Decisões arquiteturais, ADRs e diagramas do sistema.
        </p>
        <div className="mt-12 space-y-6">
          <p className="text-muted-foreground">
            [Conteúdo de arquitetura será inserido aqui.]
          </p>
        </div>
      </div>
    </div>
  );
}