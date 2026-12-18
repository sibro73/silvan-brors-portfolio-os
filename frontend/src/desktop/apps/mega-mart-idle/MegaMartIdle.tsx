import '../simple-note.css';

import { projects } from '../../../data';
import { GamePreview } from '../../../shared/GamePreview';
import { ProjectInfo } from '../ProjectInfo';

/** Spiel zuoberst, damit man beim Öffnen sofort loslegen kann; darunter die Infos. */
export function MegaMartIdle() {
  const m = projects.megamart;
  return (
    <div>
      <div className="note__game">
        <GamePreview game={m} dark />
      </div>
      <div className="note">
        <b>{m.title}</b>
        <br />
        {m.description}
      </div>
      <ProjectInfo id="megamart" />
    </div>
  );
}
