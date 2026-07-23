import type { Metadata } from 'next';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui';
import { Mail, MessageSquare } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Entre em contato com o Cyborg Snayper Universal.',
};

export default function ContatoPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <Badge variant="outline">Contato</Badge>
        <h1 className="mt-4 text-4xl font-bold tracking-tight">Contato</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          [Placeholder] Entre em contato com a equipe do Cyborg Snayper
          Universal.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <Mail className="h-6 w-6" />
              <CardTitle>Email</CardTitle>
              <CardDescription>
                [Placeholder] contato@cyborgsnayper.com
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <MessageSquare className="h-6 w-6" />
              <CardTitle>Canais</CardTitle>
              <CardDescription>
                [Placeholder] Nossos canais oficiais.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
}