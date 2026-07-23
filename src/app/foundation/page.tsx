import type { Metadata } from 'next';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui';

export const metadata: Metadata = {
  title: 'Foundation',
  description:
    'A base conceitual e os fundamentos do Cyborg Snayper Universal.',
};

const pillars = [
  {
    title: 'Brand DNA',
    description: '[Placeholder] Identidade e essência da marca.',
  },
  {
    title: 'Brand Principles',
    description: '[Placeholder] Princípios fundamentais da marca.',
  },
  {
    title: 'Brand Archetypes',
    description: '[Placeholder] Arquétipos que representam a marca.',
  },
  {
    title: 'Brand Voice',
    description: '[Placeholder] Tom e voz da comunicação.',
  },
  {
    title: 'Visual Identity',
    description: '[Placeholder] Diretrizes de identidade visual.',
  },
  {
    title: 'Design System',
    description: '[Placeholder] Sistema de design e componentes.',
  },
];

export default function FoundationPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <Badge variant="outline">Base</Badge>
        <h1 className="mt-4 text-4xl font-bold tracking-tight">Foundation</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          [Placeholder] A base conceitual e os fundamentos do Cyborg Snayper
          Universal.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {pillars.map((pillar) => (
          <Card key={pillar.title}>
            <CardHeader>
              <CardTitle>{pillar.title}</CardTitle>
              <CardDescription>{pillar.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                [Documentação em desenvolvimento.]
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}