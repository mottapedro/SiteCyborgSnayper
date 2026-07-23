import { siteConfig } from '@/lib/constants';
import { Separator } from '@/components/ui';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold">{'[ Cyborg ]'}</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {siteConfig.description}
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Navegação</h4>
            <ul className="mt-3 space-y-2">
              {['Manifesto', 'Foundation', 'Architecture', 'Research', 'Roadmap'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`/${item.toLowerCase()}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Sobre</h4>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href="/blog"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/contato"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>
        </div>
        <Separator className="my-8" />
        <p className="text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Cyborg Snayper Universal. Todos os
          direitos reservados.
        </p>
      </div>
    </footer>
  );
}