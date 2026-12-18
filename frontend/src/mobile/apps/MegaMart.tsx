import { projects } from '../../shared/content';
import { GamePreview } from '../../shared/GamePreview';
import { ProjectInfo } from '../ProjectInfo';

/** Spiel zuoberst, damit man beim Öffnen sofort loslegen kann; darunter die Infos. */
export function MegaMart() {
  const m = projects.megamart;
  return (
    <div className="m-stack m-stack--16">
      <GamePreview game={m} tall dark />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <h2 className="m-h2" style={{ fontSize: 28, letterSpacing: '-0.5px' }}>
          {m.title}
        </h2>
        <p style={{ margin: 0, fontSize: 15, color: '#3A3A3C' }}>{m.description}</p>
      </div>
      <div className="m-chips">
        {m.tags.map((t) => (
          <span key={t} className="m-pill" style={{ background: '#FBE7B5', color: '#6B3E00' }}>
            {t}
          </span>
        ))}
      </div>
      <ProjectInfo id="megamart" link="#9A5B00" />
    </div>
  );
}
