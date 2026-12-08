import '../simple-note.css';
import './ShopOutreach.css';

import { projects } from '../../../data';
import { OutreachEmail } from '../../../shared/OutreachEmail';
import { ProjectInfo } from '../ProjectInfo';

/** Links das ganze iPhone mit der Vorschau-Mail, rechts Beschreibung und Projektinfos. */
export function ShopOutreach() {
  const s = projects.shop;
  return (
    <div className="shop">
      <div className="shop__phone">
        <OutreachEmail email={s.email} framed />
      </div>
      <div className="shop__text">
        <div className="note">
          <b className="mono">{s.title}</b>
          <br />
          {s.description}
        </div>
        <ProjectInfo id="shop" />
      </div>
    </div>
  );
}
