import '../simple-note.css';
import './ShopOutreach.css';

import { projects } from '../../../data';
import { BrorsOffer } from '../../../shared/BrorsOffer';
import { OutreachEmail } from '../../../shared/OutreachEmail';
import { StampFlow } from '../../../shared/StampFlow';
import { ProjectInfo } from '../ProjectInfo';

/**
 * brorsdigital: oben die digitale Stempelkarte mit der Ablauf-Animation von brorsdigital.ch,
 * darunter Websites und PageSpeed mit der Vorschau-Mail im iPhone und den Projektinfos.
 */
export function ShopOutreach() {
  const s = projects.shop;
  return (
    <div className="bd">
      <div className="note bd__intro">
        <b className="mono">{s.title}</b>
        <br />
        {s.description}{' '}
        <a href={s.website.href} target="_blank" rel="noopener noreferrer">
          {s.website.label} ↗
        </a>
      </div>
      <section className="bd__stamp" aria-labelledby="bd-stamp">
        <BrorsOffer
          id="bd-stamp"
          offer={s.stamp}
          features={s.stamp.features}
          status={s.stamp.status}
        />
        <StampFlow />
      </section>
      <section className="bd__web" aria-labelledby="bd-web">
        <div className="bd__web-text">
          <BrorsOffer id="bd-web" offer={s.web} />
        </div>
        <div className="shop">
          <div className="shop__phone">
            <OutreachEmail email={s.email} framed />
          </div>
          <div className="shop__text">
            <ProjectInfo id="shop" />
          </div>
        </div>
      </section>
    </div>
  );
}
