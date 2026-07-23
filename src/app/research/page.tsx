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
  title: 'Research',
  description:
    'Pesquisas e estudos do Cyborg Snayper Universal.',
};

const papers = [
  {
    title: '[Placeholder] Paper 1',
    description: 'Descrição da pesquisa em desenvolvimento.',
    status: 'Em andamento',
  },
  {
    title: '[Placeholder] Paper 2',
    description: 'Descrição da pesquisa em desenvolvimento.',
    status: 'Em andamento',
  },
];

export default function ResearchPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <Badge variant="outline">Pesquisa</Badge>
        <h1 className="mt-4 text-4xl font-bold tracking-tight">Research</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          [Placeholder] Pesquisas e estudos que fundamentam o Cyborg Snayper
          Universal.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {papers.map((paper) => (
          <Card key={paper.title}>
            <CardHeader>
              <CardTitle>{paper.title}</CardTitle>
              <CardDescription>{paper.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="secondary">{paper.status}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}