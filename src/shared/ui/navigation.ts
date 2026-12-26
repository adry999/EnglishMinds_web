import { draftsVisible, siteEnv } from '@shared/seo/site-env';

export type NavKey = 'acasa' | 'grupe' | 'metoda' | 'test' | 'tabere' | 'blog';

const ALL_PAGES: readonly { key: NavKey; label: string; href: string }[] = [
  { key: 'acasa', label: 'Acasă', href: '/' },
  { key: 'grupe', label: 'Grupe', href: '/grupe/' },
  { key: 'metoda', label: 'Metoda Cambridge', href: '/metoda-cambridge/' },
  { key: 'test', label: 'Test de nivel', href: '/test-de-nivel/' },
  { key: 'tabere', label: 'Tabere de vară', href: '/tabere/' },
  { key: 'blog', label: 'Blog', href: '/blog/' },
];

const posts = import.meta.glob<string>('/src/content/blog/**/[^_]*.md', { eager: true, query: '?raw', import: 'default' });
const blogHasPosts =
  draftsVisible(import.meta.env.DEV, siteEnv(import.meta.env.SITE_ENV)) || Object.values(posts).some((post) => !/^draft:\s*true\s*$/m.test(post));

export const NAV = ALL_PAGES.filter((page) => page.key !== 'blog' || blogHasPosts);
