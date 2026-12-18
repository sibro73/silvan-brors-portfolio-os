import './mobile.css';

import {
  type ComponentType,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import {
  mobileAppFromPath,
  pathForMobileApp,
  pushPath,
  replacePath,
  syncTitle,
} from '../shared/deepLinks';
import { HOME_PATH } from '../shared/route';
import { useWallpaper } from '../shared/wallpaper';
import { Cv } from './apps/Cv';
import { Ipa } from './apps/Ipa';
import { Kalender } from './apps/Kalender';
import { Kontakt } from './apps/Kontakt';
import { MegaMart } from './apps/MegaMart';
import { Notes } from './apps/Notes';
import { Outski } from './apps/Outski';
import { Rtr } from './apps/Rtr';
import { Settings } from './apps/Settings';
import { Shop } from './apps/Shop';
import { Terminal } from './apps/Terminal';
import { Welcome } from './apps/Welcome';
import { Wetter } from './apps/Wetter';
import { AppSheet } from './AppSheet';
import { Dock } from './Dock';
import { HomeScreen } from './HomeScreen';
import { type MobileAppId, type MobileAppProps } from './mobileApps';

/** Zeiten aus design/mobile.dc.html. */
export const CLOSE_MS = 250;
export const LONG_PRESS_MS = 600;
export const TOAST_MS = 1900;

const APPS: Record<MobileAppId, ComponentType<MobileAppProps>> = {
  rtr: Rtr,
  outski: Outski,
  megamart: MegaMart,
  ipa: Ipa,
  wetter: Wetter,
  shop: Shop,
  cv: Cv,
  kalender: Kalender,
  settings: Settings,
  kontakt: Kontakt,
  notes: Notes,
  terminal: Terminal,
  welcome: Welcome,
};

/** Merkt sich im Verlauf, dass eine App offen ist: Browser-Zurück schliesst sie. */
const HISTORY_KEY = 'silvanosApp';

/** App, die beim Laden offen ist. `null`: die Seite startet direkt auf dem Home-Bildschirm (iOS-Ansicht). */
export const START_APP: MobileAppId | null = null;

/** Mitte eines Elements relativ zum Bildschirm, als transform-origin. */
function originOf(el: HTMLElement | undefined, root: HTMLElement | null): string {
  if (!el || !root) return '50% 50%';
  const a = el.getBoundingClientRect();
  const b = root.getBoundingClientRect();
  if (!b.width || !b.height) return '50% 50%';
  const x = Math.round(((a.left + a.width / 2 - b.left) / b.width) * 100);
  const y = Math.round(((a.top + a.height / 2 - b.top) / b.height) * 100);
  return `${x}% ${y}%`;
}

/** Handy-Ansicht: Home-Bildschirm mit Widgets, App-Raster und Dock. Apps öffnen bildschirmfüllend. */
interface MobileOSProps {
  /** App, die beim Laden offen ist (`null` = Home-Bildschirm). Standard: aus der Adresse (z. B. /outski). */
  startApp?: MobileAppId | null;
}

export default function MobileOS({
  startApp = mobileAppFromPath(window.location.pathname) ?? START_APP,
}: MobileOSProps = {}) {
  const [wall] = useWallpaper();
  // Beim Start ist keine App offen: man sieht sofort den Home-Bildschirm.
  const [app, setApp] = useState<MobileAppId | null>(startApp);
  const [closing, setClosing] = useState(false);
  // Erst Apps, die jemand selbst öffnet, bekommen den Fokus (nicht die Start-App).
  const [openedByUser, setOpenedByUser] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');
  const [jiggle, setJiggle] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);

  const root = useRef<HTMLDivElement>(null);
  const historyPushed = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const pressTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // Aktuelle Werte für Timer und Event-Listener
  const state = useRef({ app, closing, jiggle });
  useLayoutEffect(() => {
    state.current = { app, closing, jiggle };
  });

  const close = useCallback(() => {
    if (!state.current.app || state.current.closing) return;
    setClosing(true);
    clearTimeout(closeTimer.current);
    // Erst nach der Zoom-Animation aushängen
    closeTimer.current = setTimeout(() => {
      replacePath(HOME_PATH);
      setApp(null);
      setClosing(false);
    }, CLOSE_MS);
  }, []);

  const open = useCallback((id: MobileAppId, from?: HTMLElement) => {
    if (state.current.jiggle) return; // im Wackel-Modus löst Antippen nichts aus
    clearTimeout(closeTimer.current);
    setOrigin(originOf(from, root.current));
    const entry = { [HISTORY_KEY]: id };
    if (state.current.app && historyPushed.current) {
      window.history.replaceState(entry, '');
      replacePath(pathForMobileApp(id));
    } else {
      pushPath(pathForMobileApp(id), entry);
      historyPushed.current = true;
    }
    setApp(id);
    setOpenedByUser(true);
    setClosing(false);
  }, []);

  /** Home-Button und Wischbalken: wie Browser-Zurück, damit der Verlauf stimmt. */
  const goHome = useCallback(() => {
    if (!state.current.app || state.current.closing) return;
    if (historyPushed.current) {
      window.history.back(); // → popstate → close
    } else {
      close();
    }
  }, [close]);

  useEffect(() => {
    // Ein alter Eintrag «App offen» (z. B. nach Neuladen) darf beim nächsten Zurück keine App öffnen.
    const current: unknown = (window.history.state as Record<string, unknown> | null)?.[
      HISTORY_KEY
    ];
    if (current !== undefined) window.history.replaceState(null, '');
    // Start-App: darunter liegt die Startseite, damit Zurück die App schliesst (nur einmal, auch im StrictMode)
    if (state.current.app && !historyPushed.current) {
      replacePath(HOME_PATH);
      pushPath(pathForMobileApp(state.current.app), { [HISTORY_KEY]: state.current.app });
      historyPushed.current = true;
    } else if (!state.current.app) {
      replacePath(HOME_PATH); // unbekannte Adresse → Startseite
    }

    // Zurück (Geste, Browser-Knopf oder unser Home-Button) schliesst immer nur die offene App.
    const onPop = () => {
      historyPushed.current = false;
      syncTitle();
      close();
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [close]);

  useEffect(
    () => () => {
      clearTimeout(closeTimer.current);
      clearTimeout(pressTimer.current);
      clearTimeout(toastTimer.current);
    },
    [],
  );

  const toast = useCallback((text: string) => {
    clearTimeout(toastTimer.current);
    setToastText(text);
    toastTimer.current = setTimeout(() => setToastText(null), TOAST_MS);
  }, []);

  const pressStart = useCallback(() => {
    clearTimeout(pressTimer.current);
    if (!state.current.app) {
      pressTimer.current = setTimeout(() => setJiggle(true), LONG_PRESS_MS);
    }
  }, []);
  const pressEnd = useCallback(() => clearTimeout(pressTimer.current), []);

  const shown = app !== null && !closing;
  const Current = app ? APPS[app] : null;

  return (
    <div ref={root} className={`m-os m-wall-${wall} m-drift`}>
      <HomeScreen
        onOpen={open}
        behind={shown}
        jiggle={jiggle}
        onPressStart={pressStart}
        onPressEnd={pressEnd}
      />

      <div className="m-hint m-dockin" aria-hidden={shown}>
        <span>
          {jiggle ? 'Tippe auf «Fertig», um zu beenden' : 'Tippe auf eine App, um sie zu öffnen'}
        </span>
      </div>
      <Dock onOpen={open} />

      {jiggle && (
        <button type="button" className="m-done m-ln" onClick={() => setJiggle(false)}>
          Fertig
        </button>
      )}

      {app && Current && (
        <AppSheet
          id={app}
          closing={closing}
          origin={origin}
          onHome={goHome}
          focusOnOpen={openedByUser}
        >
          <Current open={open} goHome={goHome} toast={toast} />
        </AppSheet>
      )}

      {toastText && (
        <div role="status" className="m-toast m-ln">
          {toastText}
        </div>
      )}
    </div>
  );
}
