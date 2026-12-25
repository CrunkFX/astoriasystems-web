export const locales = ['de', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'de';

export const localeLabels: Record<Locale, string> = {
  de: 'Deutsch',
  en: 'English',
};

export const routeMap: Record<Locale, Record<string, string>> = {
  de: {
    home: '/',
    products: '/produkte',
    'products.communication': '/produkte/kommunikation',
    'products.security': '/produkte/it-sicherheit',
    'products.infrastructure': '/produkte/infrastruktur',
    'products.development': '/produkte/entwicklung',
    references: '/referenzen',
    expertise: '/expertise',
    pricing: '/preise',
    about: '/ueber-uns',
    contact: '/kontakt',
    mercy: '/mercy-ui',
    jobs: '/jobs',
    terms: '/agb',
    privacy: '/datenschutz',
    imprint: '/impressum',
  },
  en: {
    home: '/en',
    products: '/en/products',
    'products.communication': '/en/products/communication',
    'products.security': '/en/products/security',
    'products.infrastructure': '/en/products/infrastructure',
    'products.development': '/en/products/development',
    references: '/en/references',
    expertise: '/en/expertise',
    pricing: '/en/pricing',
    about: '/en/about',
    contact: '/en/contact',
    mercy: '/en/mercy-ui',
    jobs: '/en/jobs',
    terms: '/en/terms',
    privacy: '/en/privacy',
    imprint: '/en/imprint',
  },
};

/** Reverse lookup: given a path, find which route key it corresponds to */
export function getRouteKeyFromPath(locale: Locale, path: string): string | undefined {
  const routes = routeMap[locale];
  const normalized = path.replace(/\/$/, '') || '/';
  return Object.keys(routes).find((key) => routes[key] === normalized);
}

/** Get the equivalent path in another locale */
export function getAlternatePath(currentPath: string, fromLocale: Locale, toLocale: Locale): string {
  const routeKey = getRouteKeyFromPath(fromLocale, currentPath);
  if (routeKey && routeMap[toLocale][routeKey]) {
    return routeMap[toLocale][routeKey];
  }
  // Unterseiten mit gleichem Slug in beiden Sprachen, z. B. /referenzen/lightframe ↔ /en/references/lightframe
  const normalized = currentPath.replace(/\/$/, '');
  const parentKey = Object.keys(routeMap[fromLocale])
    .filter((key) => key !== 'home' && normalized.startsWith(routeMap[fromLocale][key] + '/'))
    .sort((a, b) => routeMap[fromLocale][b].length - routeMap[fromLocale][a].length)[0];
  if (parentKey && routeMap[toLocale][parentKey]) {
    return routeMap[toLocale][parentKey] + normalized.slice(routeMap[fromLocale][parentKey].length);
  }
  return routeMap[toLocale].home;
}

/** Navigation items for header */
export function getNavItems(locale: Locale) {
  const routes = routeMap[locale];
  const labels = locale === 'de'
    ? {
        home: 'Home',
        products: 'Produkte',
        expertise: 'Expertise',
        references: 'Referenzen',
        pricing: 'Preise',
        about: 'Über uns',
        contact: 'Kontakt',
      }
    : {
        home: 'Home',
        products: 'Products',
        expertise: 'Expertise',
        references: 'References',
        pricing: 'Pricing',
        about: 'About',
        contact: 'Contact',
      };

  return Object.entries(labels).map(([key, label]) => ({
    label,
    href: routes[key],
  }));
}

/** Menüpunkt aktiv? Mercy UI gehört zu den Produkten, hat aber eine eigene kurze Adresse. */
export function isActiveNav(href: string, currentPath: string) {
  if (/\/mercy-ui\/?$/.test(currentPath)) return href.endsWith('/produkte') || href.endsWith('/products');
  return currentPath === href || (href !== '/' && href !== '/en' && currentPath.startsWith(href));
}
