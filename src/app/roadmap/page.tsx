import type { Metadata } from 'next';
import { Badge } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Roadmap',
  description: 'O roadmap de evolução do Cyborg Snayper Universal.',
};

const phases = [
  {
    phase: 'Fase 1',
    title: '[Placeholder] Fundação',
    description: 'Estabelecimento da base arquitetural.',
    status: 'Em andamento',
  },
  {
    phase: 'Fase 2',
    title: '[Placeholder] Expansão',
    description: 'Expansão das capacidades do sistema.',
    status: 'Planejado',
  },
  {
    phase: 'Fase 3',
    title: '[Placeholder] Maturidade',
    description: 'Consolidação e escala.',
    status: 'Futuro',
  },
];

export default function RoadmapPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <Badge variant="outline">Evolução</Badge>
        <h1 className="mt-4 text-4xl font-bold tracking-tight">Roadmap</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          [Placeholder] A jornada de evolução do Cyborg Snayper Universal.
        </p>
        <div className="mt-12 space-y-8">
          {phases.map((phase) => (
            <div key={phase.phase} className="border-l-2 pl-6">
              <div className="flex items-center gap-3">
                <Badge>{phase.phase}</Badge>
                <span className="text-sm text-muted-foreground">
                  {phase.status}
                </span>
              </div>
              <h3 className="mt-2 text-xl font-semibold">{phase.title}</h3>
              <p className="mt-1 text-muted-foreground">
                {phase.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}