import { BearSVG, PeonyCluster } from '../designs/Artwork.jsx';
import { SafariMock } from '../designs/InvitationCards.jsx';
import { LiveValue } from './LiveValue.jsx';

export const XP_SCENES = [
  { id: 'cover', label: 'Portada' },
  { id: 'message', label: 'Mensaje' },
  { id: 'details', label: 'Detalles' },
  { id: 'location', label: 'Ubicación' },
  { id: 'confirm', label: 'Confirmar' },
];

export function FineIcon({ type, size = 15 }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };
  const paths = {
    calendar: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v5l3 2" />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s6-6.4 6-11a6 6 0 1 0-12 0c0 4.6 6 11 6 11z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
    heart: <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />,
    music: (
      <>
        <path d="M9 18V6l10-2v12" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="16" cy="16" r="3" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M4 20l1.5-4A7 7 0 1 1 8 18.5L4 20z" />
        <path d="M9 10c.5 2.4 2.1 4 4.5 4.5" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...common}>
      {paths[type]}
    </svg>
  );
}

export function InviteDecor({ collection }) {
  if (collection === 'floral') {
    return (
      <>
        {[8, 28, 64, 82].map((left, i) => (
          <span
            key={i}
            className="xp-deco xp-petal"
            style={{ left: `${left}%`, top: `${-6 - i * 5}%`, animationDelay: `${i * 1.15}s` }}
          />
        ))}
        <div className="xp-deco" style={{ top: 18, right: -24, width: 94, opacity: 0.55 }}>
          <PeonyCluster />
        </div>
      </>
    );
  }
  if (collection === 'minimal') {
    return (
      <>
        {[
          { t: 18, l: 18 },
          { t: 26, l: 78 },
          { t: 55, l: 12 },
          { t: 70, l: 84 },
          { t: 36, l: 48 },
        ].map((s, i) => (
          <span
            key={i}
            className="xp-deco xp-star"
            style={{
              top: `${s.t}%`,
              left: `${s.l}%`,
              fontSize: i === 4 ? 12 : 9,
              animationDelay: `${i * 0.42}s`,
            }}
          >
            ✦
          </span>
        ))}
      </>
    );
  }
  if (collection === 'celestial') {
    return (
      <>
        {[
          { t: 17, l: 17 },
          { t: 25, l: 78 },
          { t: 45, l: 11 },
          { t: 64, l: 84 },
          { t: 76, l: 25 },
        ].map((s, i) => (
          <span
            key={i}
            className="xp-deco xp-star"
            style={{
              top: `${s.t}%`,
              left: `${s.l}%`,
              color: '#f8ead5',
              fontSize: i === 1 ? 12 : 9,
              animationDelay: `${i * 0.34}s`,
            }}
          >
            ✦
          </span>
        ))}
        {[
          { t: 32, l: -8, w: 92 },
          { t: 69, l: 63, w: 78 },
        ].map((c, i) => (
          <span
            key={`c${i}`}
            className="xp-deco"
            style={{
              top: `${c.t}%`,
              left: `${c.l}%`,
              width: c.w,
              height: c.w * 0.32,
              borderRadius: 999,
              background: 'rgba(248,234,213,.22)',
              filter: 'blur(1px)',
              animation: 'xp-cloud 7s ease-in-out infinite',
              animationDelay: `${i * 1.3}s`,
            }}
          />
        ))}
      </>
    );
  }
  if (collection === 'safari') {
    return (
      <>
        {[
          { t: 17, l: 12, r: -28 },
          { t: 28, l: 78, r: 38 },
          { t: 62, l: 14, r: -10 },
          { t: 76, l: 80, r: 18 },
        ].map((leaf, i) => (
          <span
            key={i}
            className="xp-deco"
            style={{
              top: `${leaf.t}%`,
              left: `${leaf.l}%`,
              '--r': `${leaf.r}deg`,
              width: 25,
              height: 10,
              borderRadius: '50%',
              background: 'var(--xp-soft)',
              opacity: 0.34,
              animation: 'xp-leaf 5.8s ease-in-out infinite',
              animationDelay: `${i * 0.45}s`,
            }}
          />
        ))}
      </>
    );
  }
  if (collection === 'coquette') {
    return (
      <>
        {[
          { t: 18, l: 16, s: 18 },
          { t: 28, l: 79, s: 15 },
          { t: 62, l: 12, s: 14 },
          { t: 76, l: 84, s: 17 },
        ].map((b, i) => (
          <span
            key={i}
            className="xp-deco"
            style={{
              top: `${b.t}%`,
              left: `${b.l}%`,
              color: i % 2 ? '#d8b7ec' : 'var(--xp-accent)',
              fontSize: b.s,
              opacity: 0.44,
              animation: 'xp-butterfly 6.4s ease-in-out infinite',
              animationDelay: `${i * 0.52}s`,
            }}
          >
            ⌁
          </span>
        ))}
        <span
          className="xp-deco"
          style={{
            top: '21%',
            right: '22%',
            color: '#d5b985',
            fontSize: 10,
            opacity: 0.55,
            animation: 'xp-shimmer 2.8s ease-in-out infinite',
          }}
        >
          ✦
        </span>
      </>
    );
  }
  return (
    <>
      {[
        { t: 18, l: 18 },
        { t: 26, l: 74 },
        { t: 63, l: 17 },
        { t: 75, l: 79 },
      ].map((s, i) => (
        <span
          key={i}
          className="xp-deco xp-honey-drop"
          style={{ top: `${s.t}%`, left: `${s.l}%`, animationDelay: `${i * 0.7}s` }}
        />
      ))}
      <span
        className="xp-deco"
        style={{
          top: '19%',
          right: '18%',
          color: 'var(--xp-soft)',
          fontSize: 10,
          opacity: 0.42,
          animation: 'xp-float 6s ease-in-out infinite',
        }}
      >
        ••
      </span>
    </>
  );
}

function InviteSymbol({ collection }) {
  if (collection === 'floral')
    return (
      <div className="xp-scale" style={{ '--d': '160ms' }}>
        <div className="xp-symbol xp-flower-symbol">
          <PeonyCluster />
        </div>
      </div>
    );
  if (collection === 'minimal') {
    return (
      <div className="xp-scale" style={{ '--d': '160ms' }}>
        <div className="xp-symbol xp-moon-symbol">
          <svg viewBox="0 0 100 100">
            <defs>
              <radialGradient id="xpMoon" cx="40%" cy="35%">
                <stop offset="0%" stopColor="#fffaf0" />
                <stop offset="100%" stopColor="#c9a876" />
              </radialGradient>
            </defs>
            <path d="M50 10 A40 40 0 1 0 50 90 A30 35 0 1 1 50 10 Z" fill="url(#xpMoon)" />
            <path d="M32 72 Q50 84 68 72" stroke="#c9a876" strokeWidth="2" fill="none" opacity=".45" />
          </svg>
        </div>
      </div>
    );
  }
  if (collection === 'celestial') {
    return (
      <div className="xp-scale" style={{ '--d': '160ms' }}>
        <div className="xp-symbol xp-moon-symbol">
          <svg viewBox="0 0 100 100">
            <path d="M50 8 A42 42 0 1 0 50 92 A31 36 0 1 1 50 8 Z" fill="#d6b878" />
            <path
              d="M17 70 C30 58 43 64 51 71 C62 79 75 70 84 62"
              stroke="#f8ead5"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              opacity=".38"
            />
          </svg>
        </div>
      </div>
    );
  }
  if (collection === 'safari') {
    return (
      <div className="xp-scale" style={{ '--d': '160ms' }}>
        <div className="xp-symbol">
          <SafariMock size="sm" babyName="" date="" />
        </div>
      </div>
    );
  }
  if (collection === 'coquette') {
    return (
      <div className="xp-scale" style={{ '--d': '160ms' }}>
        <div className="xp-symbol">
          <svg viewBox="0 0 120 100" style={{ width: '100%', display: 'block' }}>
            <path d="M58 50 C30 18 8 34 18 62 C25 84 48 69 58 52" fill="#f4c8df" opacity=".82" />
            <path d="M62 50 C90 18 112 34 102 62 C95 84 72 69 62 52" fill="#d8b7ec" opacity=".86" />
            <path d="M58 54 C34 86 16 80 22 58 C28 41 48 49 58 54" fill="#f6d8e8" opacity=".9" />
            <path d="M62 54 C86 86 104 80 98 58 C92 41 72 49 62 54" fill="#e7c9f3" opacity=".9" />
            <rect x="57" y="38" width="6" height="30" rx="3" fill="#8b557a" />
          </svg>
        </div>
      </div>
    );
  }
  return (
    <div className="xp-scale" style={{ '--d': '160ms' }}>
      <div className="xp-symbol">
        <BearSVG />
      </div>
    </div>
  );
}

export function InviteSceneCover({ data, collection }) {
  return (
    <div className="xp-scene xp-center active" key={`cover-${collection}`}>
      <div className="xp-kicker xp-reveal" style={{ '--d': '120ms' }}>
        Baby Shower
      </div>
      <div
        className="xp-script xp-reveal"
        style={{ '--d': '260ms', fontSize: 16, lineHeight: 1.2, maxWidth: 230 }}
      >
        Un pequeño milagro viene en camino...
      </div>
      <InviteSymbol collection={collection} />
      <div
        className="xp-script xp-reveal"
        style={{ '--d': '560ms', fontSize: 18, lineHeight: 1.15, maxWidth: 220 }}
      >
        {data.phrase}
      </div>
      <LiveValue as="div" value={data.baby} className="xp-name xp-reveal" style={{ '--d': '820ms' }} />
      <div className="xp-copy xp-reveal" style={{ '--d': '1080ms', marginTop: 8 }}>
        Una invitación hecha para emocionar.
      </div>
    </div>
  );
}

export function InviteSceneMessage({ data }) {
  return (
    <div className="xp-scene xp-center active" key="message">
      <div className="xp-kicker xp-reveal" style={{ '--d': '120ms' }}>
        con mucho amor
      </div>
      <div className="xp-title xp-reveal" style={{ '--d': '300ms', maxWidth: 240 }}>
        Queremos invitarte
      </div>
      <div
        className="xp-reveal"
        style={{ '--d': '540ms', width: 38, height: 1, background: 'var(--xp-soft)', margin: '16px 0' }}
      />
      <p
        className="xp-script xp-reveal"
        style={{ '--d': '680ms', fontSize: 18, lineHeight: 1.45, maxWidth: 250, color: 'var(--xp-ink)' }}
      >
        Con mucho amor queremos invitarte a celebrar este momento tan especial.
      </p>
      <div className="xp-copy xp-reveal" style={{ '--d': '980ms', marginTop: 14 }}>
        {data.parents}
      </div>
    </div>
  );
}

export function InviteSceneDetails({ data }) {
  const rows = [
    { icon: 'calendar', label: 'Fecha', value: data.date },
    { icon: 'clock', label: 'Hora', value: data.time },
    { icon: 'heart', label: 'Lugar', value: data.place },
    { icon: 'pin', label: 'Dirección', value: data.address || data.city },
  ];
  return (
    <div className="xp-scene active" key="details">
      <div className="xp-kicker xp-reveal" style={{ '--d': '100ms' }}>
        detalles del evento
      </div>
      <div className="xp-title xp-reveal" style={{ '--d': '260ms' }}>
        Acompáñanos a celebrar nuestro baby shower
      </div>
      <div className="xp-detail-list">
        {rows.map((r, i) => (
          <div key={r.label} className="xp-detail xp-reveal" style={{ '--d': `${520 + i * 170}ms` }}>
            <div className="xp-detail-icon">
              <FineIcon type={r.icon} />
            </div>
            <div>
              <div className="xp-detail-label">{r.label}</div>
              <LiveValue as="div" value={r.value} className="xp-detail-value" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function InviteSceneLocation({ data }) {
  return (
    <div className="xp-scene active" key="location">
      <div className="xp-kicker xp-reveal" style={{ '--d': '100ms' }}>
        ubicación
      </div>
      <div className="xp-title xp-reveal" style={{ '--d': '260ms' }}>
        Dirección lista para abrir
      </div>
      <div className="xp-map-card xp-scale" style={{ '--d': '420ms' }}>
        <svg className="xp-route" viewBox="0 0 260 190">
          <path
            d="M20 132 C72 96 88 156 132 112 S182 42 236 74"
            stroke="var(--xp-soft)"
            strokeWidth="10"
            fill="none"
            opacity=".34"
          />
          <path
            d="M20 132 C72 96 88 156 132 112 S182 42 236 74"
            stroke="var(--xp-accent)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="42" cy="122" r="14" fill="var(--xp-soft)" opacity=".18" />
          <circle cx="205" cy="76" r="24" fill="var(--xp-soft)" opacity=".16" />
        </svg>
        <div className="xp-pin" />
      </div>
      <LiveValue
        as="div"
        value={`${data.place} · ${data.address || data.city}`}
        className="xp-copy xp-reveal"
        style={{ '--d': '900ms' }}
      />
      <button
        className="xp-btn xp-btn-secondary xp-reveal"
        style={{ '--d': '1080ms', marginTop: 14, width: '100%' }}
        onClick={(e) => e.stopPropagation()}
      >
        Ver ubicación
      </button>
      <div className="xp-copy xp-reveal" style={{ '--d': '1240ms', marginTop: 10 }}>
        Te llevamos directo al lugar.
      </div>
    </div>
  );
}

export function InviteSceneConfirm() {
  return (
    <div className="xp-scene xp-center active" key="confirm">
      <div className="xp-kicker xp-reveal" style={{ '--d': '120ms' }}>
        confirmación
      </div>
      <div className="xp-title xp-reveal" style={{ '--d': '300ms' }}>
        ¿Nos acompañas?
      </div>
      <p
        className="xp-script xp-reveal"
        style={{ '--d': '520ms', fontSize: 18, lineHeight: 1.4, maxWidth: 230, color: 'var(--xp-ink)' }}
      >
        Confirma con un toque por WhatsApp y guarda el recordatorio.
      </p>
      <div className="xp-button-row">
        <div className="xp-reveal" style={{ '--d': '760ms' }}>
          <button
            className="xp-btn xp-btn-primary"
            style={{ width: '100%' }}
            onClick={(e) => e.stopPropagation()}
          >
            Confirmar asistencia
          </button>
        </div>
        <button
          className="xp-btn xp-btn-secondary xp-reveal"
          style={{ '--d': '940ms' }}
          onClick={(e) => e.stopPropagation()}
        >
          Agregar al calendario
        </button>
      </div>
      <div className="xp-copy xp-reveal" style={{ '--d': '1140ms', marginTop: 14 }}>
        Confirmación en un toque · Recordatorio guardado
      </div>
    </div>
  );
}
