import type { AppId } from '../desktop/apps.registry';
import type { MobileAppId } from '../mobile/mobileApps';
import { HOME_PATH } from './route';

/**
 * Eigene Adressen für die Apps, z. B. silvanbrors.ch/outski. Wer so einen Link öffnet,
 * landet direkt in der App (Desktop: Fenster vorne, Handy: App offen). Umgekehrt zeigt die
 * Adresszeile immer die App, die gerade vorne ist, damit man den Link teilen kann.
 */
export interface DeepLink {
  /** Pfad ohne Schrägstrich, so steht er in der Adresszeile. */
  slug: string;
  /** Weitere Schreibweisen, die auf dieselbe App führen. */
  aliases: string[];
  desktop: AppId;
  /** `null`: Auf dem Handy gibt es die App nicht, man landet auf dem Home-Bildschirm. */
  mobile: MobileAppId | null;
  /** Seitentitel im Browser-Tab. */
  title: string;
}

export const DEEP_LINKS: DeepLink[] = [
  {
    slug: 'rigged-to-riches',
    aliases: ['rtr'],
    desktop: 'rtr',
    mobile: 'rtr',
    title: 'Rigged to Riches',
  },
  { slug: 'outski', aliases: [], desktop: 'outski', mobile: 'outski', title: 'Outski' },
  {
    slug: 'mega-mart-idle',
    aliases: ['megamart', 'mega-mart'],
    desktop: 'megamart',
    mobile: 'megamart',
    title: 'Mega Mart Idle',
  },
  {
    slug: 'ipa-assistent',
    aliases: ['ipa'],
    desktop: 'ipa',
    mobile: 'ipa',
    title: 'IPA-Assistent',
  },
  {
    slug: 'brorsdigital',
    aliases: ['shop', 'shop-outreach'],
    desktop: 'shop',
    mobile: 'shop',
    title: 'brorsdigital',
  },
  {
    slug: 'wetterstation',
    aliases: ['wetter'],
    desktop: 'wetter',
    mobile: 'wetter',
    title: 'Wetterstation',
  },
  { slug: 'lebenslauf', aliases: ['cv'], desktop: 'cv', mobile: 'cv', title: 'Lebenslauf' },
  { slug: 'kontakt', aliases: ['mail'], desktop: 'kontakt', mobile: 'kontakt', title: 'Kontakt' },
  {
    slug: 'ueber-mich',
    aliases: ['about'],
    desktop: 'about',
    mobile: 'notes',
    title: 'Über mich',
  },
  { slug: 'projekte', aliases: [], desktop: 'finder', mobile: null, title: 'Projekte' },
];

export const SITE_TITLE = 'Silvan Brors – Portfolio';

const normalize = (path: string) =>
  decodeURIComponent(path).replace(/\/+$/, '').replace(/^\/+/, '').toLowerCase();

/** Link zum Pfad (auch Aliase, Grossschreibung und Schrägstrich am Ende). */
export function linkForPath(path: string): DeepLink | undefined {
  let key: string;
  try {
    key = normalize(path);
  } catch {
    return undefined;
  }
  if (!key) return undefined;
  return DEEP_LINKS.find((l) => l.slug === key || l.aliases.includes(key));
}

export const desktopAppFromPath = (path: string) => linkForPath(path)?.desktop;
export const mobileAppFromPath = (path: string) => linkForPath(path)?.mobile ?? null;

export function pathForDesktopApp(id: AppId | null | undefined): string {
  const link = DEEP_LINKS.find((l) => l.desktop === id);
  return link ? `/${link.slug}` : HOME_PATH;
}

export function pathForMobileApp(id: MobileAppId | null | undefined): string {
  const link = id ? DEEP_LINKS.find((l) => l.mobile === id) : undefined;
  return link ? `/${link.slug}` : HOME_PATH;
}

function titleFor(path: string): string {
  const link = linkForPath(path);
  return link ? `${link.title} – Silvan Brors` : SITE_TITLE;
}

/**
 * Schreibt den Pfad in die Adresszeile, ohne neuen Verlaufseintrag und ohne Neuladen.
 * Der Verlaufs-Zustand (z. B. «App offen» auf dem Handy) bleibt erhalten.
 */
export function replacePath(path: string): void {
  document.title = titleFor(path);
  if (window.location.pathname === path) return;
  window.history.replaceState(window.history.state, '', path + window.location.search);
}

/** Wie `replacePath`, aber als neuer Eintrag im Verlauf (Zurück führt wieder hierher). */
export function pushPath(path: string, state: unknown): void {
  document.title = titleFor(path);
  window.history.pushState(state, '', path + window.location.search);
}

/** Nach Zurück/Vorwärts: Titel passend zur Adresse. */
export const syncTitle = () => {
  document.title = titleFor(window.location.pathname);
};
