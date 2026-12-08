import './outreach-email.css';

import type { OutreachEmail as Email } from '../data';

/**
 * Vorschau-Mail von shop-outreach, so wie sie in iOS Mail ankommt. `framed`: im iPhone-Rahmen
 * (Desktop). Ohne Rahmen direkt als iOS-Ansicht (Handy). Immer hell wie eine echte Mail.
 * Die Buttons öffnen wie in der echten Mail die Website, hier eine Beispiel-Vorschau und den Check.
 */
export function OutreachEmail({ email: e, framed = false }: { email: Email; framed?: boolean }) {
  const mail = (
    <div className="omail__screen">
      <div className="omail__nav" aria-hidden="true">
        <span>‹ Posteingang</span>
      </div>
      <div className="omail__head">
        <span className="omail__avatar" aria-hidden="true">
          {e.fromInitials}
        </span>
        <div className="omail__who">
          <span className="omail__from">{e.from}</span>
          <span className="omail__to">An: {e.to}</span>
        </div>
      </div>
      <h4 id="omail-subject" className="omail__subject">
        {e.subject}
      </h4>
      <div className="omail__body">
        <p>{e.greeting}</p>
        <p>{e.intro}</p>
        <a
          className="omail__btn"
          href={e.previewButton.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {e.previewButton.label} →
        </a>
        <p className="omail__small">{e.previewNote}</p>
        <p>{e.price}</p>
        <p className="omail__finding">{e.finding}</p>
        <a
          className="omail__btn omail__btn--outline"
          href={e.analysisButton.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {e.analysisButton.label} →
        </a>
        <p>{e.question}</p>
        <p>{e.closing}</p>
        <div className="omail__sig">
          <div className="omail__sig-name">
            <img src={e.signature.logo.src} alt={e.signature.logo.alt} width={51} height={28} />
            {e.signature.name}
          </div>
          <div className="omail__sig-role">
            {e.signature.role.map((r) => (
              <span key={r}>{r}</span>
            ))}
          </div>
          <div className="omail__sig-link">{e.signature.website.label}</div>
        </div>
        <p className="omail__footer">{e.footer}</p>
      </div>
    </div>
  );

  return (
    <figure className="omail" aria-labelledby="omail-subject">
      {framed ? (
        <div className="omail__phone">
          <div className="omail__status" aria-hidden="true">
            <span>9:41</span>
            <span className="omail__island" />
            <span>●●●</span>
          </div>
          {mail}
        </div>
      ) : (
        <div className="omail__plain">{mail}</div>
      )}
      <figcaption className="omail__caption">{e.caption}</figcaption>
    </figure>
  );
}
