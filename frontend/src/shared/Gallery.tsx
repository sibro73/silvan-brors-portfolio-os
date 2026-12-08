import './gallery.css';

import { useRef, useState } from 'react';

interface GalleryProps {
  images: { src: string; alt: string }[];
  /** Name für Screenreader, z. B. «Bilder aus Rigged to Riches». */
  label: string;
}

function reducedMotion(): boolean {
  return typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
}

/** Bilder zum Durchblättern: wischen/scrollen oder mit den Pfeilen. Desktop und Handy. */
export function Gallery({ images, label }: GalleryProps) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const onScroll = () => {
    const el = track.current;
    if (!el || !el.clientWidth) return;
    setIndex(Math.min(images.length - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))));
  };

  const go = (i: number) => {
    const next = Math.min(images.length - 1, Math.max(0, i));
    setIndex(next);
    const el = track.current;
    el?.scrollTo?.({ left: next * el.clientWidth, behavior: reducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <div className="gallery" role="region" aria-roledescription="Karussell" aria-label={label}>
      <ul ref={track} className="gallery__track" onScroll={onScroll}>
        {images.map((img, i) => (
          <li
            key={img.src}
            className="gallery__slide"
            aria-roledescription="Bild"
            aria-label={`${i + 1} von ${images.length}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
              width={1280}
              height={720}
            />
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="gallery__btn gallery__btn--prev"
        aria-label="Vorheriges Bild"
        disabled={index === 0}
        onClick={() => go(index - 1)}
      >
        ‹
      </button>
      <button
        type="button"
        className="gallery__btn gallery__btn--next"
        aria-label="Nächstes Bild"
        disabled={index === images.length - 1}
        onClick={() => go(index + 1)}
      >
        ›
      </button>
      <span className="gallery__count" aria-live="polite">
        {index + 1} / {images.length}
      </span>
    </div>
  );
}
