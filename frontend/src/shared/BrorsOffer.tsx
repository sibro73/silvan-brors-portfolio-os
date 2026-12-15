import './brors-offer.css';

import type { BrorsOffer as Offer } from '../data';

interface BrorsOfferProps {
  id: string;
  offer: Offer;
  /** Aufzählung unter dem Text (Stempelkarte: was die Karte kann). */
  features?: string[];
  /** Kleiner Hinweis zum Stand des Angebots. */
  status?: string;
}

/** Text zu einem Angebot von Brors Digital: Titel, Beschreibung, Preis, Links. Desktop und Handy. */
export function BrorsOffer({ id, offer: o, features, status }: BrorsOfferProps) {
  return (
    <div className="bdo">
      <p className="bdo__kicker">{o.kicker}</p>
      <h3 id={id} className="bdo__title">
        {o.title}
      </h3>
      <p>{o.text}</p>
      {features && (
        <ul className="bdo__list">
          {features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      )}
      <p className="bdo__price">{o.price}</p>
      {status && <p className="bdo__status">{status}</p>}
      <div className="bdo__links">
        {o.links.map((l, i) => (
          <a
            key={l.href}
            className={i === 0 ? 'bdo__btn' : 'bdo__btn bdo__btn--line'}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {l.label} ↗
          </a>
        ))}
      </div>
    </div>
  );
}
