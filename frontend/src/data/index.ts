/**
 * Statische Fallback-Daten. Solange das Backend fehlt (oder nicht antwortet),
 * zeigt die Seite diese Inhalte. Werte in eckigen Klammern sind Platzhalter
 * und bleiben stehen, bis echte Daten da sind.
 */
import classicJson from './classic.json';
import eventsJson from './events.json';
import ipaJson from './ipa.json';
import profileJson from './profile.json';
import projectsJson from './projects.json';
import statusJson from './status.json';

export interface Link {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  greeting: string;
  tagline: string;
  /** Einleitung, Teile mit `mark` werden hervorgehoben. */
  intro: { text: string; mark?: boolean }[];
  /** Weitere Absätze über mich (Über mich.txt, Notizen am Handy). */
  about: string[];
  /** Repo dieser Seite. */
  source: Link;
  tip: string;
  /** Tipp in der Handy-Ansicht (Notizen). */
  tipMobile: string;
  /** Stichworte im Profil-Widget der Handy-Ansicht. */
  tags: string[];
  /** Kurzfassung für `skills --top` im Terminal. */
  skillsTop: string;
  skills: { area: string; items: string }[];
  motto: string[];
  contact: { email: string; subject: string; text: string; links: Link[] };
  cv: {
    role: string;
    /** Bild der ersten Seite (aus docs/cv/lebenslauf.html), als Vorschau im Fenster. */
    preview: string;
    /** Hochauflösend für die Grossansicht (Zoom bis 300 %). */
    previewLarge: string;
    previewAlt: string;
    downloadLabel: string;
    downloadHref: string;
  };
  welcome: { title: string; subtitle: string; hint: string };
}

export interface Projects {
  rtr: {
    title: string;
    /** Steht vorübergehend dort, wo später der Trailer läuft. */
    poster: { src: string; alt: string; note: string };
    description: string;
    tags: string[];
    cta: Link;
  };
  outski: BrowserGame;
  /** Mega Mart Idle: liegt als Kopie unter public/spiele/mega-mart-idle/, wird wie Outski eingebettet. */
  megamart: BrowserGame;
  wetter: {
    title: string;
    description: string;
    placeholder: string;
    /** Handy-Ansicht: Zeile im Widget und Untertitel in der App. */
    widget: string;
    subtitle: string;
    temperature: string;
  };
  /** brorsdigital: oben die Stempelkarte (mit Ablauf-Animation), darunter Websites und PageSpeed. */
  shop: {
    title: string;
    description: string;
    tags: string[];
    website: Link;
    stamp: BrorsOffer & { features: string[]; status: string };
    web: BrorsOffer;
    email: OutreachEmail;
  };
  /** Projektkarten im Willkommensfenster. `app` = AppId aus apps.registry.ts. */
  cards: { app: string; title: string; text: string }[];
  /** «Über das Projekt» in jedem Projekt-Fenster, Desktop und Handy. */
  details: Record<ProjectId, ProjectDetails>;
}

/** Browser-Spiel, das im Fenster (Desktop) bzw. in der App (Handy) läuft. */
export interface BrowserGame {
  title: string;
  /** Live-Adresse des Spiels, wird im Fenster eingebettet. */
  url: string;
  /** Seite zum Spiel für «In neuem Tab öffnen». Fehlt sie, gilt `url`. */
  page?: string;
  description: string;
  tags: string[];
  play: {
    /** Widget am Handy. */
    label: string;
    loading: string;
    hint: string;
    frameTitle: string;
    fullscreen: string;
    newTab: string;
  };
}

/** Ein Angebot von Brors Digital im brorsdigital-Fenster. Links öffnen brorsdigital.ch in einem neuen Tab. */
export interface BrorsOffer {
  kicker: string;
  title: string;
  text: string;
  price: string;
  links: Link[];
}

/** Vorschau-Mail von brorsdigital: echte Vorlage (preview_mail.html), echter Messwert, anonymisiert. */
export interface OutreachEmail {
  caption: string;
  from: string;
  /** Avatar im Mail-Kopf (iOS Mail). */
  fromInitials: string;
  to: string;
  subject: string;
  greeting: string;
  intro: string;
  /** Hauptbutton (dunkel): öffnet die Beispiel-Vorschau in einem neuen Tab. */
  previewButton: Link;
  previewNote: string;
  price: string;
  /** Kleiner Nachsatz zum Befund der heutigen Website. */
  finding: string;
  /** Umrandeter Button: öffnet den PageSpeed-Check auf brorsdigital.ch in einem neuen Tab. */
  analysisButton: Link;
  question: string;
  closing: string;
  signature: {
    name: string;
    role: string[];
    website: Link;
    logo: { src: string; alt: string };
  };
  footer: string;
}

export type ProjectId = 'rtr' | 'outski' | 'megamart' | 'ipa' | 'wetter' | 'shop';

export interface ProjectDetails {
  /** Absätze: was das Projekt ist und warum. */
  summary: string[];
  /** «So funktioniert es». */
  points: string[];
  tech: string[];
  /** Echtes Bild des Projekts (16:9), in allen Ansichten. */
  image?: { src: string; alt: string };
  /** Mehrere echte Bilder zum Durchblättern. Ersetzt `image` in den Projekt-Apps (klassisch: `image`). */
  gallery?: { src: string; alt: string }[];
  /** Live-Website zum Projekt. */
  website?: Link;
  /** Öffentliches Repo. Fehlt es, steht `codeNote` da. */
  repo?: Link;
  codeNote?: string;
}

export interface IpaData {
  greeting: string;
  /** Begrüssung auf der Live-Seite (RAG über die Notizen auf Cloudflare). */
  agentGreeting: string;
  footer: string;
  /** Hinweis in der Fusszeile, wenn der Chat nur Beispiele zeigt. */
  exampleNote: string;
  /** Fusszeile auf der Live-Seite. */
  agentFooter: string;
  inputLabel: string;
  placeholder: string;
  thinking: string;
  exampleLabel: string;
  examples: { question: string; answer: string; source: string }[];
}

/** Gleiche Form wie später `GET /api/status`. */
export interface Status {
  wishlists: string | number;
  clipsHeute: string | number;
  ipaFragen: string | number;
  letzterBericht: string;
}

/**
 * Termin für den Kalender in der Menüleiste.
 * `when`: so genau, wie bekannt: "2027", "2027-02" oder "2027-02-15". Nichts erfinden.
 */
export interface CalendarEvent {
  title: string;
  detail?: string;
  when: string;
}

export const profile: Profile = profileJson;
export const projects: Projects = projectsJson;
export const ipa: IpaData = ipaJson;
export const status: Status = statusJson;
export const events: CalendarEvent[] = eventsJson;

/** Klassische Ansicht unter /klassisch: eine normale Portfolio-Seite. */
export interface ClassicData {
  hero: {
    badge: string;
    title: string;
    text: string;
    terminal: { cmd: string; out: { text: string; tone?: 'muted' | 'yellow' }[] }[];
  };
  filters: { id: string; label: string }[];
  projects: {
    /** Projekt aus `projects.json` → `details`: liefert das Bild. */
    detailsId?: ProjectId;
    name: string;
    /** Art, z. B. «AI, Automatisierung». */
    kind: string;
    /** Filter-Kategorien (ids aus `filters`). */
    filters: string[];
    /** Farbe der Bildfläche auf der Karte (Hintergrund, wenn kein Bild da ist). */
    color: string;
    /** Eigenes Bild, nur wenn es kein `detailsId` gibt (z. B. Silvan OS). Sonst aus `details`. */
    image?: { src: string; alt: string };
    status?: string;
    text: string;
    tags: string[];
    website?: Link;
    repo?: Link;
  }[];
  timeline: { when: string; title: string; text: string }[];
  skills: { label: string; items: string[]; bg: string; fg: string }[];
  languages: string;
  contactTitle: string;
}

export const classic: ClassicData = classicJson as ClassicData;
