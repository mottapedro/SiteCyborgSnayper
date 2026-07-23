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
  title: 'Blog',
  description: 'Artigos e publicações do Cyborg Snayper Universal.',
};

const posts = [
  {
    title: '[Placeholder] Primeiro Post',
    description: 'Descrição do post.',
    date: '2026-01-01',
  },
  {
    title: '[Placeholder] Segundo Post',
    description: 'Descrição do post.',
    date: '2026-02-01',
  },
];

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <Badge variant="outline">Publicações</Badge>
        <h1 className="mt-4 text-4xl font-bold tracking-tight">Blog</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Artigos, reflexões e atualizações sobre o Cyborg Snayper Universal.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <Card key={post.title}>
            <CardHeader>
              <CardTitle>{post.title}</CardTitle>
              <CardDescription>{post.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <time className="text-xs text-muted-foreground">
                {post.date}
              </time>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}