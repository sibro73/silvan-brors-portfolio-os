import './game-preview.css';

import { useRef, useState } from 'react';

import { projects } from './content';

/**
 * Outski zum Spielen, direkt im Fenster (Desktop) oder in der App (Handy).
 * Lädt sofort beim Öffnen und bekommt den Fokus, damit man gleich mit der Tastatur losfahren kann.
 */
export function GamePreview({ tall = false }: { tall?: boolean }) {
  const o = projects.outski;
  const [loaded, setLoaded] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  const fullscreen = () => {
    const el = frame.current;
    if (!el?.requestFullscreen) return;
    el.requestFullscreen().catch(() => {});
  };

  return (
    <div className="game">
      <div className={tall ? 'game__stage game__stage--tall' : 'game__stage'}>
        {!loaded && (
          <span className="game__loading" role="status">
            {o.play.loading}
          </span>
        )}
        <iframe
          ref={frame}
          className="game__frame"
          src={o.url}
          title={o.play.frameTitle}
          allow="fullscreen; autoplay; gamepad"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => {
            setLoaded(true);
            frame.current?.focus();
          }}
        />
      </div>
      <div className="game__bar">
        <span className="game__status">{o.play.hint}</span>
        <button type="button" className="game__link" onClick={fullscreen}>
          {o.play.fullscreen}
        </button>
        <a className="game__link" href={o.url} target="_blank" rel="noopener noreferrer">
          {o.play.newTab} ↗
        </a>
      </div>
    </div>
  );
}
