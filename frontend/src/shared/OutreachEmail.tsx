import './outreach-email.css';

import type { OutreachEmail as Email } from '../data';

/**
 * Beispiel-E-Mail von shop-outreach als Mail-Vorschau (Desktop und Handy). Immer hell wie
 * ein Blatt Papier, damit es auch in dunklen Fenstern wie eine echte Mail aussieht.
 */
export function OutreachEmail({ email: e }: { email: Email }) {
  return (
    <figure className="omail" aria-labelledby="omail-subject">
      <div className="omail__sheet">
        <dl className="omail__head">
          <div>
            <dt>Von:</dt>
            <dd>{e.from}</dd>
          </div>
          <div>
            <dt>Antwort an:</dt>
            <dd>{e.replyTo}</dd>
          </div>
          <div>
            <dt>An:</dt>
            <dd>{e.to}</dd>
          </div>
          <div>
            <dt>Betreff:</dt>
            <dd id="omail-subject" className="omail__subject">
              {e.subject}
            </dd>
          </div>
        </dl>
        <div className="omail__body">
          <p>{e.greeting}</p>
          <p>{e.intro}</p>
          <div className="omail__highlight">
            <span className="omail__hl-label">{e.highlight.label}:</span>{' '}
            <strong className="omail__hl-value">{e.highlight.value}</strong>
            <span className="omail__hl-text">{e.highlight.text}</span>
          </div>
          <p>{e.findingsIntro}</p>
          <ul className="omail__findings">
            {e.findings.map((f) => (
              <li key={f.label}>
                <span>{f.label}</span>
                <span>{f.value}</span>
              </li>
            ))}
          </ul>
          <p>
            {e.analysisText}
            <br />
            <span className="omail__url">{e.analysisUrl}</span>
          </p>
          {e.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>{e.closing}</p>
          <p className="omail__sig">
            --
            {e.signature.map((line) => (
              <span key={line}>
                <br />
                {line}
              </span>
            ))}
          </p>
          <p className="omail__footer">{e.footer}</p>
        </div>
      </div>
      <figcaption className="omail__caption">{e.caption}</figcaption>
    </figure>
  );
}
