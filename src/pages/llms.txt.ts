// /llms.txt: kurze Übersicht für KI-Assistenten (Format: https://llmstxt.org).
// Entsteht beim Build aus denselben Daten wie die Seiten, damit nichts auseinanderläuft.
import type { APIRoute } from 'astro';
import { routeMap, type Locale } from '../i18n/config';
import { t } from '../i18n/utils';
import { expertiseAreas } from '../data/expertise';
import { projects } from '../data/references';
import { projectPath } from '../data/projectPaths';

const SERVICES = ['communication', 'security', 'infrastructure', 'development'];

export const GET: APIRoute = ({ site }) => {
  const base = (site?.href ?? 'https://www.astoria.systems/').replace(/\/$/, '');
  const link = (name: string, path: string, text: string) => `- [${name}](${base}${path}): ${text}`;

  const sections = (locale: Locale) => {
    const routes = routeMap[locale];
    const de = locale === 'de';
    return [
      `## ${de ? 'Leistungen' : 'Services'}`,
      '',
      ...SERVICES.map((key) =>
        link(t(locale, `services.${key}.title`), routes[`products.${key}`], t(locale, `services.${key}.pageDescription`)),
      ),
      '',
      `## ${de ? 'Fachthemen' : 'Expertise'}`,
      '',
      ...expertiseAreas.map((a) => link(a.title[locale], `${routes.expertise}/${a.slug}`, a.summary[locale])),
      '',
      `## ${de ? 'Produkte' : 'Products'}`,
      '',
      ...projects.map((p) => link(p.name, projectPath(p.slug, locale), `${p.lead[locale]} (${p.status[locale]})`)),
      link('Mercy UI', routes.mercy, t(locale, 'services.mercy.description')),
      '',
      `## ${de ? 'Unternehmen' : 'Company'}`,
      '',
      link(t(locale, 'about.pageTitle'), routes.about, t(locale, 'about.founded')),
      link(t(locale, 'nav.references'), routes.references, de ? 'Projekte und Kundenstimmen' : 'Projects and customer feedback'),
      link(t(locale, 'pricing.title'), routes.pricing, t(locale, 'pricing.pageDescription')),
      link(t(locale, 'contact.title'), routes.contact, `${t(locale, 'contact.info.phone')}, ${t(locale, 'contact.info.email')}`),
    ];
  };

  const text = [
    '# Astoria Systems',
    '',
    '> Astoria Systems entwickelt und betreibt Websites, Kundenportale, individuelle Software und Apps und kümmert sich um Kommunikation, IT-Sicherheit und Infrastruktur für Unternehmen in Deutschland.',
    '',
    `Hauptsitz: ${t('de', 'contact.info.address')}. Weiterer Standort: Kleve. Telefon: ${t('de', 'contact.info.phone')}. E-Mail: ${t('de', 'contact.info.email')}. Sprachen: Deutsch und Englisch.`,
    '',
    ...sections('de'),
    '',
    '## English',
    '',
    'Astoria Systems builds and runs websites, customer portals, custom software and apps, and takes care of communication, IT security and infrastructure for businesses in Germany.',
    '',
    ...sections('en'),
    '',
  ].join('\n');

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
