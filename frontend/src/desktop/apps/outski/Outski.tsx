import '../simple-note.css';

import { projects } from '../../../data';
import { GamePreview } from '../../../shared/GamePreview';
import { ProjectInfo } from '../ProjectInfo';

export function Outski() {
  const o = projects.outski;
  return (
    <div>
      <div className="note">
        <b>{o.title}</b>
        <br />
        {o.description}
      </div>
      <div className="note__media">
        <GamePreview />
      </div>
      <ProjectInfo id="outski" />
    </div>
  );
}
