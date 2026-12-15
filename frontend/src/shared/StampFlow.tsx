import './stamp-flow.css';

import { useEffect, useId, useRef, useState } from 'react';

import { REDUCED_MOTION_QUERY } from './useMediaQuery';

const CUP = (
  <>
    <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z" fill="currentColor" />
    <path
      d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    />
  </>
);

function Note({ className, title, text }: { className: string; title: string; text: string }) {
  return (
    <g className={`f-note ${className}`}>
      <rect className="f-note-shadow" x="252" y="22" width="176" height="44" rx="11" />
      <rect className="f-note-box" x="250" y="18" width="176" height="44" rx="11" />
      <rect className="f-note-ic" x="260" y="28" width="24" height="24" rx="6" />
      <g transform="translate(264 32)" className="f-note-cup">
        {CUP}
      </g>
      <text x="292" y="37" className="f-note-t">
        {title}
      </text>
      <text x="292" y="52" className="f-note-s">
        {text}
      </text>
    </g>
  );
}

function canAnimateNow() {
  return (
    typeof window !== 'undefined' &&
    'IntersectionObserver' in window &&
    typeof window.matchMedia === 'function' &&
    !window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

/**
 * Ablauf-Animation der digitalen Stempelkarte, übernommen von brorsdigital.ch
 * (shop-outreach/web/src/landing/Flow.tsx). Läuft einmal (9 s), sobald sie zur Hälfte sichtbar ist,
 * danach «Nochmal abspielen». Bei «Bewegung reduzieren» steht das Schlussbild da.
 */
export function StampFlow() {
  const titleId = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const [canAnimate] = useState(canAnimateNow);
  // run 0 = Schlussbild; jede Erhöhung spielt neu ab. waiting: erstes Bild, bis die Grafik sichtbar ist.
  const [run, setRun] = useState(canAnimate ? 1 : 0);
  const [waiting, setWaiting] = useState(canAnimate);

  useEffect(() => {
    if (!canAnimate || !wrap.current) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => setWaiting(false), 350);
      },
      { threshold: 0.5 },
    );
    io.observe(wrap.current);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [canAnimate]);

  return (
    <div ref={wrap} className="stampflow">
      <figure key={run} className={run === 0 ? 'flow' : waiting ? 'flow play wait' : 'flow play'}>
        <svg className="flow-svg" viewBox="0 0 480 300" role="img" aria-labelledby={titleId}>
          <title id={titleId}>
            Ablauf: Der Gast scannt den QR-Code und hat die Karte im Handy. An der Kasse scannt das
            Personal die Karte, ein Stempel kommt dazu und eine Mitteilung erscheint. Ist die Karte
            voll, gibt es den Kaffee gratis.
          </title>
          <line className="f-floor" x1="10" y1="270" x2="470" y2="270" />
          <g className="f-staff">
            <circle cx="82" cy="112" r="17" />
            <path d="M50 190 v-34 a32 32 0 0 1 64 0 v34 z" />
          </g>
          <g className="f-scanner">
            <rect x="108" y="150" width="30" height="15" rx="4" />
            <circle cx="112" cy="166" r="7" className="f-hand-staff" />
          </g>
          <polygon className="f-beam" points="138,152 138,163 182,118 182,52" />
          <rect className="f-counter" x="30" y="180" width="214" height="90" rx="10" />
          <rect className="f-counter-top" x="24" y="172" width="226" height="12" rx="4" />
          <g className="f-qr">
            <rect x="146" y="124" width="40" height="46" rx="4" />
            <rect className="f-qr-m" x="152" y="130" width="10" height="10" />
            <rect className="f-qr-m" x="170" y="130" width="10" height="10" />
            <rect className="f-qr-m" x="152" y="148" width="10" height="10" />
            <rect className="f-qr-m" x="170" y="148" width="4" height="4" />
            <rect className="f-qr-m" x="176" y="154" width="4" height="4" />
            <rect className="f-qr-m" x="166" y="143" width="4" height="4" />
            <text x="166" y="166" textAnchor="middle">
              QR
            </text>
          </g>
          <g className="f-cup">
            <g transform="translate(200 140) scale(1.5)">
              {CUP}
              <path
                className="f-steam"
                d="M8 3.5c-.8 1 .8 2 0 3M11.5 3.5c-.8 1 .8 2 0 3"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </g>
          </g>
          <g className="f-guest">
            <circle cx="392" cy="96" r="19" />
            <path d="M356 270 V162 a36 36 0 0 1 72 0 V270 z" />
          </g>
          <g className="f-phone">
            <rect className="f-phone-body" x="0" y="0" width="40" height="66" rx="7" />
            <rect className="f-screen" x="3" y="6" width="34" height="54" rx="3" />
            <g className="f-finder">
              <path d="M8 14v-4h4M28 10h4v4M32 50v4h-4M12 54h-4v-4" />
            </g>
            <rect className="f-scanline" x="7" y="18" width="26" height="2" rx="1" />
            <g className="f-card">
              <rect x="6" y="16" width="28" height="24" rx="3" />
              <circle cx="10.5" cy="30" r="2.4" className="f-dot" />
              <circle cx="15.3" cy="30" r="2.4" className="f-dot" />
              <circle cx="20.1" cy="30" r="2.4" className="f-dot" />
              <circle cx="24.9" cy="30" r="2.4" className="f-dot f-dot4" />
              <circle cx="29.7" cy="30" r="2.4" className="f-ring" />
              <circle cx="29.7" cy="30" r="2.4" className="f-dot f-dot5" />
            </g>
            <circle className="f-hand" cx="36" cy="58" r="8" />
          </g>
          <g className="f-rings">
            <circle className="f-ring1" cx="206" cy="73" r="12" />
            <circle className="f-ring2" cx="206" cy="73" r="12" />
          </g>
          <Note className="f-note1" title="Stempel 9 / 10" text="Noch 1 bis zur Prämie" />
          <Note className="f-note2" title="Prämie bereit" text="10. Kaffee gratis" />
          <g className="f-confetti">
            <circle r="4" />
            <rect width="7" height="7" rx="1.5" />
            <circle r="3" />
            <rect width="6" height="6" rx="1.5" />
            <circle r="4" />
            <rect width="7" height="7" rx="1.5" />
            <circle r="3" />
            <rect width="6" height="6" rx="1.5" />
          </g>
        </svg>
        <figcaption>
          <ol className="flow-steps">
            <li>
              <span>1</span>QR-Code scannen
            </li>
            <li>
              <span>2</span>An der Kasse scannen
            </li>
            <li>
              <span>3</span>Stempel und Mitteilung
            </li>
            <li>
              <span>4</span>Prämie abholen
            </li>
          </ol>
          <button
            type="button"
            className="flow-replay"
            onClick={() => {
              setWaiting(false);
              setRun((r) => r + 1);
            }}
          >
            {canAnimate ? 'Nochmal abspielen' : 'Ablauf abspielen'}
          </button>
        </figcaption>
      </figure>
    </div>
  );
}
