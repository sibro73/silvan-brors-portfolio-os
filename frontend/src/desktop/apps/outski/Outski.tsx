import '../simple-note.css';

import { projects } from '../../../data';
import { GamePreview } from '../../../shared/GamePreview';
import { ProjectInfo } from '../ProjectInfo';

/** Spiel zuoberst, damit man beim Öffnen sofort losfahren kann; darunter die Infos. */
export function Outski() {
  const o = projects.outski;
  return (
    <div>
      <div className="note__game">
        <GamePreview />
      </div>
      <div className="note">
        <b>{o.title}</b>
        <br />
        {o.description}
      </div>
      <ProjectInfo id="outski" />
    </div>
  );
}
