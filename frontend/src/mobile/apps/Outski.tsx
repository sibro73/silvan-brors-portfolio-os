import { projects } from '../../shared/content';
import { GamePreview } from '../../shared/GamePreview';
import { ProjectInfo } from '../ProjectInfo';

/** Spiel zuoberst, damit man beim Öffnen sofort losfahren kann; darunter die Infos. */
export function Outski() {
  const o = projects.outski;
  return (
    <div className="m-stack m-stack--16">
      <GamePreview tall />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <h2 className="m-h2" style={{ fontSize: 28, letterSpacing: '-0.5px' }}>
          {o.title}
        </h2>
        <p style={{ margin: 0, fontSize: 15, color: '#3A3A3C' }}>{o.description}</p>
      </div>
      <div className="m-chips">
        {o.tags.map((t) => (
          <span key={t} className="m-pill" style={{ background: '#DCEBFA', color: '#0B4F8A' }}>
            {t}
          </span>
        ))}
      </div>
      <ProjectInfo id="outski" link="#0B5FA5" />
    </div>
  );
}
