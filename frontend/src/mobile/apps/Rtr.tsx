import { useStatus } from '../../api/statusContext';
import { projects } from '../../shared/content';
import type { MobileAppProps } from '../mobileApps';
import { ProjectInfo } from '../ProjectInfo';

const gold = '#F2C14E';

export function Rtr({ toast }: MobileAppProps) {
  const { status } = useStatus();
  const rtr = projects.rtr;
  return (
    <div className="m-stack m-stack--16">
      <div
        style={{
          position: 'relative',
          aspectRatio: '16 / 9',
          borderRadius: 16,
          overflow: 'hidden',
          background: '#0B0E13',
        }}
      >
        <img
          src={rtr.poster.src}
          alt={rtr.poster.alt}
          decoding="async"
          width={1232}
          height={706}
          style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <span
          style={{
            position: 'absolute',
            right: 10,
            bottom: 8,
            padding: '2px 8px',
            borderRadius: 999,
            background: 'rgba(0,0,0,0.6)',
            fontSize: 12,
          }}
        >
          {rtr.poster.note}
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <h2 className="m-h2" style={{ fontSize: 28, letterSpacing: '-0.5px' }}>
          {rtr.title}
        </h2>
        <p style={{ margin: 0, fontSize: 15, color: 'rgba(255,255,255,0.85)' }}>
          {rtr.description}
        </p>
      </div>
      <div className="m-chips">
        {rtr.tags.map((t) => (
          <span
            key={t}
            className="m-pill"
            style={{ background: 'rgba(242,193,78,0.18)', color: gold }}
          >
            {t}
          </span>
        ))}
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '14px 16px',
          borderRadius: 14,
          background: 'rgba(255,255,255,0.08)',
        }}
      >
        <span style={{ fontSize: 15, color: 'rgba(255,255,255,0.85)' }}>Wishlists</span>
        <span style={{ fontSize: 17, fontWeight: 700 }}>{status.wishlists}</span>
      </div>
      <button
        type="button"
        className="m-primary"
        style={{ background: gold, color: '#1D1D1F', fontWeight: 700 }}
        onClick={() => toast('Steam-Link folgt')}
      >
        {rtr.cta.label}
      </button>
      <ProjectInfo id="rtr" link="#F2C14E" />
    </div>
  );
}
