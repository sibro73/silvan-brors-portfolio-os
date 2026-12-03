import '../simple-note.css';

import { projects } from '../../../data';
import { OutreachEmail } from '../../../shared/OutreachEmail';
import { ProjectInfo } from '../ProjectInfo';

export function ShopOutreach() {
  const s = projects.shop;
  return (
    <div>
      <div className="note">
        <b className="mono">{s.title}</b>
        <br />
        {s.description}
      </div>
      <div className="note__email">
        <OutreachEmail email={s.email} framed />
      </div>
      <ProjectInfo id="shop" />
    </div>
  );
}
