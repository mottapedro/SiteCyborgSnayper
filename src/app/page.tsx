import { Button } from '@/components/ui';
import { ArrowRight, BarChart3, Eye, Brain, Shield } from 'lucide-react';
import Link from 'next/link';

const principles = [
  {
    icon: Eye,
    title: 'Observação',
    description:
      'Monitoramento contínuo e sistemático dos mercados financeiros.',
  },
  {
    icon: Brain,
    title: 'Compreensão',
    description:
      'Análise cognitiva profunda para interpretação de padrões e sinais.',
  },
  {
    icon: BarChart3,
    title: 'Decisão',
    description:
      'Tomada de decisão fundamentada em dados e evidências.',
  },
  {
    icon: Shield,
    title: 'Confiança',
    description:
      'Sistema robusto e transparente construído com rigor científico.',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Cyborg Snayper Universal
            </h1>
            <p className="mt-6 text-lg text-muted-foreground md:text-xl">
              Plataforma cognitiva para observação, compreensão e tomada de
              decisão em mercados financeiros.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Button asChild>
                <Link href="/manifesto">
                  Manifesto <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/architecture">Arquitetura</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section className="border-t">
        <div className="container mx-auto px-4 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">Princípios</h2>
            <p className="mt-4 text-muted-foreground">
              Fundamentos que guiam cada decisão arquitetural e cada linha de
              código.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle) => (
              <div
                key={principle.title}
                className="group relative rounded-lg border p-6 transition-colors hover:bg-muted/50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border bg-background">
                  <principle.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold">{principle.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t">
        <div className="container mx-auto px-4 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Conheça a Fundação
            </h2>
            <p className="mt-4 text-muted-foreground">
              Explore a base conceitual e arquitetural do Cyborg Snayper
              Universal.
            </p>
            <Button asChild className="mt-8">
              <Link href="/foundation">
                Foundation <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}