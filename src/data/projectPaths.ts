import type { Locale } from '../i18n/config';
import { routeMap } from '../i18n/config';

/** Adresse der Detailseite eines eigenen Projekts, z. B. /referenzen/lightframe */
export const projectPath = (slug: string, locale: Locale): string => `${routeMap[locale].references}/${slug}`;
