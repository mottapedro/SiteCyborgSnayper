import { type SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'Cyborg Snayper Universal',
  description:
    'Plataforma cognitiva para observação, compreensão e tomada de decisão em mercados financeiros.',
  url: 'https://cyborgsnayper.com',
  ogImage: '/images/og.jpg',
  links: {
    github: 'https://github.com/cyborgsnayper',
    twitter: 'https://twitter.com/cyborgsnayper',
  },
};

export const navItems = [
  { title: 'Início', href: '/' },
  { title: 'Manifesto', href: '/manifesto' },
  { title: 'Foundation', href: '/foundation' },
  { title: 'Architecture', href: '/architecture' },
  { title: 'Research', href: '/research' },
  { title: 'Roadmap', href: '/roadmap' },
  { title: 'Blog', href: '/blog' },
  { title: 'Contato', href: '/contato' },
] as const;