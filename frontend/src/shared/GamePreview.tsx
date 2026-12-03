import './game-preview.css';

import { useRef, useState } from 'react';

import { projects } from './content';

/**
 * Outski zum Spielen, direkt im Fenster (Desktop) oder in der App (Handy).
 * Das Spiel lädt erst nach dem Klick, damit das Öffnen der App nichts Schweres herunterlädt.
 */
export function GamePreview() {
  const o = projects.outski;
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  const fullscreen = () => {
    const el = frame.current;
    if (!el?.requestFullscreen) return;
    el.requestFullscreen().catch(() => {});
  };

  return (
    <div className="game">
      <div className="game__stage">
        {playing ? (
          <iframe
            ref={frame}
            className="game__frame"
            src={o.url}
            title={o.play.frameTitle}
            allow="fullscreen; autoplay; gamepad"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => frame.current?.focus()}
          />
        ) : (
          <div className="game__poster">
            <svg
              className="game__mountains"
              viewBox="0 0 320 180"
              preserveAspectRatio="xMidYMax slice"
              aria-hidden="true"
            >
              <path d="M0 150 L70 70 L110 110 L170 40 L240 120 L280 90 L320 130 V180 H0 Z" />
              <path
                className="game__snow"
                d="M150 63 L170 40 L190 63 L180 58 L170 66 L160 58 Z M58 84 L70 70 L82 84 L70 80 Z"
              />
            </svg>
            <button type="button" className="game__play" onClick={() => setPlaying(true)}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M7 4l14 8-14 8z" />
              </svg>
              {o.play.label}
            </button>
            <span className="game__hint">{o.play.hint}</span>
          </div>
        )}
      </div>
      <div className="game__bar">
        <span className="game__status">{o.status}</span>
        {playing && (
          <button type="button" className="game__link" onClick={fullscreen}>
            {o.play.fullscreen}
          </button>
        )}
        <a className="game__link" href={o.url} target="_blank" rel="noopener noreferrer">
          {o.play.newTab} ↗
        </a>
      </div>
    </div>
  );
}
