import { BearSVG, PeonyCluster } from './Artwork.jsx';

export function DulceEsperaMock({ size = 'lg', babyName = 'Mateo', date = '12 · 06 · 26' }) {
  const sm = size === 'sm';
  return (
    <div className="invite-mock invite-honey">
      <div
        className="watercolor"
        style={{ width: '70%', height: '40%', top: '-8%', left: '-10%', background: '#e8c989' }}
      />
      <div
        className="watercolor"
        style={{ width: '55%', height: '40%', bottom: '-10%', right: '-12%', background: '#d4a574' }}
      />
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ position: 'absolute', inset: 0, opacity: 0.07 }}
      >
        <defs>
          <pattern id="hex" x="0" y="0" width="14" height="12" patternUnits="userSpaceOnUse">
            <polygon
              points="7,0 14,3.5 14,8.5 7,12 0,8.5 0,3.5"
              fill="none"
              stroke="#7a4f1f"
              strokeWidth="0.4"
            />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#hex)" />
      </svg>
      <div
        style={{
          position: 'absolute',
          top: '6%',
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: 'Outfit,sans-serif',
          fontSize: sm ? 5 : 8,
          letterSpacing: '0.32em',
          textTransform: 'uppercase',
          color: '#7a4f1f',
          fontWeight: 500,
        }}
      >
        — Baby Shower —
      </div>
      <div
        style={{
          position: 'absolute',
          top: '24%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: sm ? '44%' : '50%',
        }}
      >
        <BearSVG />
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: sm ? '22%' : '23%',
          left: 0,
          right: 0,
          textAlign: 'center',
          padding: '0 8%',
        }}
      >
        <div className="script" style={{ fontSize: sm ? 10 : 20, color: '#7a4f1f', lineHeight: 1.1 }}>
          Una dulce
        </div>
        <div
          className="display"
          style={{ fontSize: sm ? 14 : 28, color: '#3d2410', letterSpacing: '-0.02em' }}
        >
          bendición
        </div>
        <div className="script" style={{ fontSize: sm ? 8 : 14, color: '#7a4f1f' }}>
          está en camino
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: '7%', left: 0, right: 0, textAlign: 'center' }}>
        <div className="display" style={{ fontSize: sm ? 9 : 16, color: '#3d2410', letterSpacing: '0.1em' }}>
          {babyName}
        </div>
        <div
          style={{
            width: sm ? 28 : 44,
            height: 1,
            background: '#7a4f1f',
            margin: sm ? '2px auto' : '4px auto',
            opacity: 0.4,
          }}
        />
        <div
          style={{
            fontFamily: 'Outfit,sans-serif',
            fontSize: sm ? 5 : 9,
            letterSpacing: '0.24em',
            color: '#7a4f1f',
          }}
        >
          {date}
        </div>
      </div>
    </div>
  );
}

export function JardinMock({ size = 'lg', babyName = 'Sofía', date = '24 · 07 · 26' }) {
  const sm = size === 'sm';
  return (
    <div className="invite-mock invite-floral">
      <div
        className="watercolor"
        style={{ width: '70%', height: '50%', top: '-15%', right: '-15%', background: '#e8b4b0' }}
      />
      <div
        className="watercolor"
        style={{ width: '50%', height: '40%', bottom: '-10%', left: '-10%', background: '#f5cfc9' }}
      />
      <div style={{ position: 'absolute', top: '-6%', left: '-10%', width: sm ? '48%' : '52%' }}>
        <PeonyCluster />
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: '-3%',
          right: '-8%',
          width: sm ? '38%' : '45%',
          transform: 'rotate(180deg)',
        }}
      >
        <PeonyCluster />
      </div>
      <div
        style={{
          position: 'absolute',
          top: '28%',
          right: '14%',
          fontSize: sm ? 5 : 8,
          color: '#c87a76',
          opacity: 0.7,
        }}
      >
        ❀
      </div>
      <div
        style={{
          position: 'absolute',
          top: '44%',
          left: '13%',
          fontSize: sm ? 4 : 7,
          color: '#c87a76',
          opacity: 0.6,
        }}
      >
        ❀
      </div>
      <div
        style={{
          position: 'absolute',
          top: '8%',
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: 'Cormorant Garamond,serif',
          fontStyle: 'italic',
          fontSize: sm ? 7 : 12,
          color: '#8a4f4f',
          letterSpacing: '0.06em',
        }}
      >
        — celebrando —
      </div>
      <div
        style={{ position: 'absolute', top: '36%', left: 0, right: 0, textAlign: 'center', padding: '0 12%' }}
      >
        <div className="script" style={{ fontSize: sm ? 8 : 15, color: '#8a4f4f' }}>
          un nuevo amor
        </div>
        <div
          className="display"
          style={{ fontSize: sm ? 15 : 30, color: '#5c2a2a', letterSpacing: '-0.02em', lineHeight: 0.95 }}
        >
          está por
        </div>
        <div
          className="display"
          style={{
            fontSize: sm ? 20 : 40,
            color: '#5c2a2a',
            fontStyle: 'italic',
            fontFamily: 'DM Serif Display,serif',
            letterSpacing: '-0.03em',
            lineHeight: 0.95,
          }}
        >
          florecer
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: sm ? '68%' : '69%',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: sm ? 4 : 8,
        }}
      >
        <div style={{ width: sm ? 12 : 22, height: 1, background: '#c4a47c' }} />
        <div
          style={{
            width: sm ? 5 : 8,
            height: sm ? 5 : 8,
            border: '1px solid #c4a47c',
            transform: 'rotate(45deg)',
          }}
        />
        <div style={{ width: sm ? 12 : 22, height: 1, background: '#c4a47c' }} />
      </div>
      <div style={{ position: 'absolute', bottom: '7%', left: 0, right: 0, textAlign: 'center' }}>
        <div className="script" style={{ fontSize: sm ? 10 : 18, color: '#5c2a2a' }}>
          {babyName}
        </div>
        <div
          style={{
            fontFamily: 'Outfit,sans-serif',
            fontSize: sm ? 5 : 8,
            letterSpacing: '0.32em',
            color: '#8a4f4f',
            marginTop: sm ? 1 : 4,
            textTransform: 'uppercase',
          }}
        >
          {date}
        </div>
      </div>
    </div>
  );
}

export function MilagroMock({ size = 'lg', babyName = 'Luna', date = '03 · 09 · 26' }) {
  const sm = size === 'sm';
  return (
    <div className="invite-mock invite-minimal">
      <div
        className="watercolor"
        style={{ width: '75%', height: '40%', top: '15%', left: '10%', background: '#e8d4a8', opacity: 0.28 }}
      />
      <div
        style={{
          position: 'absolute',
          top: sm ? '19%' : '21%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: sm ? '27%' : '30%',
        }}
      >
        <svg viewBox="0 0 100 100" style={{ width: '100%', display: 'block' }}>
          <defs>
            <radialGradient id="mn" cx="40%" cy="40%">
              <stop offset="0%" stopColor="#f5e9d8" />
              <stop offset="100%" stopColor="#c9a876" />
            </radialGradient>
          </defs>
          <path d="M50 10 A40 40 0 1 0 50 90 A30 35 0 1 1 50 10 Z" fill="url(#mn)" />
        </svg>
      </div>
      {[
        { t: '11%', l: '17%', s: sm ? 5 : 8 },
        { t: '17%', l: '77%', s: sm ? 4 : 7 },
        { t: '29%', l: '14%', s: sm ? 3 : 5 },
        { t: '57%', l: '84%', s: sm ? 4 : 7 },
      ].map((st, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: st.t,
            left: st.l,
            fontSize: st.s,
            color: '#c9a876',
            opacity: 0.7,
          }}
        >
          ✦
        </div>
      ))}
      <div
        style={{
          position: 'absolute',
          top: '7%',
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: 'Outfit,sans-serif',
          fontSize: sm ? 5 : 8,
          letterSpacing: '0.42em',
          textTransform: 'uppercase',
          color: '#a08560',
          fontWeight: 500,
        }}
      >
        Baby Shower
      </div>
      <div
        style={{
          position: 'absolute',
          top: sm ? '51%' : '53%',
          left: 0,
          right: 0,
          textAlign: 'center',
          padding: '0 10%',
        }}
      >
        <div className="script" style={{ fontSize: sm ? 7 : 13, color: '#a08560' }}>
          lo más pequeño
        </div>
        <div
          className="display"
          style={{ fontSize: sm ? 12 : 22, color: '#3a2a1a', letterSpacing: '-0.02em', lineHeight: 1.05 }}
        >
          puede cambiarlo
        </div>
        <div
          className="display"
          style={{
            fontSize: sm ? 15 : 28,
            color: '#3a2a1a',
            fontFamily: 'DM Serif Display,serif',
            fontStyle: 'italic',
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}
        >
          todo.
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: sm ? '77%' : '78%',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: sm ? 3 : 6,
        }}
      >
        <div style={{ width: sm ? 18 : 34, height: 1, background: '#c9a876' }} />
        <div style={{ fontSize: sm ? 5 : 10, color: '#c9a876' }}>✦</div>
        <div style={{ width: sm ? 18 : 34, height: 1, background: '#c9a876' }} />
      </div>
      <div style={{ position: 'absolute', bottom: '7%', left: 0, right: 0, textAlign: 'center' }}>
        <div
          className="display"
          style={{
            fontSize: sm ? 8 : 15,
            color: '#3a2a1a',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
          }}
        >
          {babyName}
        </div>
        <div
          style={{
            fontFamily: 'Outfit,sans-serif',
            fontSize: sm ? 5 : 8,
            letterSpacing: '0.32em',
            color: '#a08560',
            marginTop: sm ? 1 : 3,
          }}
        >
          {date}
        </div>
      </div>
    </div>
  );
}

export function CelestialMock({
  size = 'lg',
  babyName = 'Baby Isabella',
  date = 'Domingo 26 de mayo',
  place = 'Terraza Rosé',
}) {
  const sm = size === 'sm';
  return (
    <div className="invite-mock invite-celestial">
      <div
        className="watercolor"
        style={{
          width: '70%',
          height: '42%',
          top: '-14%',
          left: '-18%',
          background: '#d6b878',
          opacity: 0.22,
        }}
      />
      <div
        className="watercolor"
        style={{
          width: '60%',
          height: '42%',
          bottom: '-14%',
          right: '-18%',
          background: '#7f8ea8',
          opacity: 0.32,
        }}
      />
      {[
        { t: '15%', l: '18%', s: sm ? 5 : 9 },
        { t: '20%', l: '78%', s: sm ? 4 : 8 },
        { t: '41%', l: '12%', s: sm ? 4 : 7 },
        { t: '61%', l: '82%', s: sm ? 5 : 9 },
        { t: '73%', l: '24%', s: sm ? 3 : 6 },
      ].map((st, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: st.t,
            left: st.l,
            fontSize: st.s,
            color: '#f8ead5',
            opacity: 0.72,
            animation: 'xp-shimmer 3s ease-in-out infinite',
            animationDelay: `${i * 0.35}s`,
          }}
        >
          ✦
        </div>
      ))}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: sm ? '30%' : '35%',
          filter: 'drop-shadow(0 0 18px rgba(214,184,120,.35))',
        }}
      >
        <svg viewBox="0 0 100 100" style={{ width: '100%', display: 'block' }}>
          <path d="M50 8 A42 42 0 1 0 50 92 A31 36 0 1 1 50 8 Z" fill="#d6b878" />
          <path
            d="M18 68 C30 58 42 64 50 70 C61 78 74 71 84 62"
            stroke="#f8ead5"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            opacity=".42"
          />
        </svg>
      </div>
      <div
        style={{
          position: 'absolute',
          top: '7%',
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: 'Outfit,sans-serif',
          fontSize: sm ? 5 : 8,
          letterSpacing: '0.42em',
          textTransform: 'uppercase',
          color: '#f8ead5',
          fontWeight: 600,
        }}
      >
        Baby Shower
      </div>
      <div
        style={{ position: 'absolute', top: '50%', left: 0, right: 0, textAlign: 'center', padding: '0 11%' }}
      >
        <div className="script" style={{ fontSize: sm ? 8 : 15, color: '#f8ead5' }}>
          una estrellita
        </div>
        <div className="display" style={{ fontSize: sm ? 16 : 32, color: '#fff9ee', lineHeight: 0.96 }}>
          viene en camino
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: '8%', left: 0, right: 0, textAlign: 'center' }}>
        <div className="display" style={{ fontSize: sm ? 9 : 17, color: '#fff9ee', letterSpacing: '0.08em' }}>
          {babyName}
        </div>
        <div
          style={{
            fontFamily: 'Outfit,sans-serif',
            fontSize: sm ? 5 : 8,
            letterSpacing: '0.24em',
            color: '#f8ead5',
            marginTop: sm ? 2 : 5,
          }}
        >
          {date}
        </div>
        {!sm && (
          <div className="script" style={{ fontSize: 11, color: 'rgba(248,234,213,.82)', marginTop: 3 }}>
            {place}
          </div>
        )}
      </div>
    </div>
  );
}

export function SafariMock({
  size = 'lg',
  babyName = 'Baby Isabella',
  date = 'Domingo 26 de mayo',
  place = 'Terraza Rosé',
}) {
  const sm = size === 'sm';
  return (
    <div className="invite-mock invite-safari">
      <div
        className="watercolor"
        style={{
          width: '70%',
          height: '45%',
          top: '-12%',
          right: '-16%',
          background: '#9caf88',
          opacity: 0.28,
        }}
      />
      <div
        className="watercolor"
        style={{
          width: '60%',
          height: '42%',
          bottom: '-12%',
          left: '-18%',
          background: '#d9c29d',
          opacity: 0.38,
        }}
      />
      {[
        { t: '18%', l: '12%', r: -24 },
        { t: '31%', l: '78%', r: 34 },
        { t: '69%', l: '17%', r: -12 },
        { t: '75%', l: '76%', r: 22 },
      ].map((leaf, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            top: leaf.t,
            left: leaf.l,
            width: sm ? 14 : 23,
            height: sm ? 6 : 10,
            borderRadius: '50%',
            background: '#9caf88',
            opacity: 0.42,
            transform: `rotate(${leaf.r}deg)`,
            animation: 'xp-float 5s ease-in-out infinite',
            animationDelay: `${i * 0.45}s`,
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute',
          top: '22%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: sm ? '42%' : '48%',
          animation: 'xp-float 6s ease-in-out infinite',
        }}
      >
        <svg viewBox="0 0 130 120" style={{ width: '100%', display: 'block' }}>
          <ellipse cx="66" cy="82" rx="34" ry="24" fill="#d9b27c" />
          <rect x="47" y="78" width="8" height="28" rx="4" fill="#b37a4c" />
          <rect x="77" y="78" width="8" height="28" rx="4" fill="#b37a4c" />
          <path d="M82 26 C98 25 107 39 105 55 C103 71 92 78 82 75 Z" fill="#d9b27c" />
          <rect x="72" y="30" width="16" height="50" rx="8" fill="#d9b27c" />
          <circle cx="93" cy="43" r="2.2" fill="#4c3a28" />
          <path
            d="M90 52 Q96 55 101 51"
            stroke="#4c3a28"
            strokeWidth="1.3"
            fill="none"
            strokeLinecap="round"
          />
          <path d="M74 38 L66 19 L83 31 Z" fill="#b37a4c" opacity=".65" />
          <path d="M96 35 L105 18 L105 41 Z" fill="#b37a4c" opacity=".65" />
          <circle cx="58" cy="61" r="3" fill="#b37a4c" opacity=".55" />
          <circle cx="72" cy="54" r="2.5" fill="#b37a4c" opacity=".5" />
          <circle cx="81" cy="68" r="3" fill="#b37a4c" opacity=".45" />
        </svg>
      </div>
      <div
        style={{
          position: 'absolute',
          top: '7%',
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: 'Outfit,sans-serif',
          fontSize: sm ? 5 : 8,
          letterSpacing: '0.34em',
          textTransform: 'uppercase',
          color: '#6d7b55',
          fontWeight: 700,
        }}
      >
        Baby Shower
      </div>
      <div
        style={{ position: 'absolute', top: '57%', left: 0, right: 0, textAlign: 'center', padding: '0 10%' }}
      >
        <div className="script" style={{ fontSize: sm ? 8 : 15, color: '#6d7b55' }}>
          una pequeña aventura
        </div>
        <div className="display" style={{ fontSize: sm ? 14 : 28, color: '#4c3a28', lineHeight: 0.96 }}>
          está por comenzar
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: '7%', left: 0, right: 0, textAlign: 'center' }}>
        <div className="display" style={{ fontSize: sm ? 9 : 17, color: '#4c3a28', letterSpacing: '0.08em' }}>
          {babyName}
        </div>
        <div
          style={{
            fontFamily: 'Outfit,sans-serif',
            fontSize: sm ? 5 : 8,
            letterSpacing: '0.22em',
            color: '#6d7b55',
            marginTop: sm ? 2 : 5,
          }}
        >
          {date}
        </div>
        {!sm && (
          <div className="script" style={{ fontSize: 11, color: '#6d7b55', marginTop: 3 }}>
            {place}
          </div>
        )}
      </div>
    </div>
  );
}

export function CoquetteMock({
  size = 'lg',
  babyName = 'Baby Isabella',
  date = 'Domingo 26 de mayo',
  place = 'Terraza Rosé',
}) {
  const sm = size === 'sm';
  return (
    <div className="invite-mock invite-coquette">
      <div
        className="watercolor"
        style={{
          width: '70%',
          height: '44%',
          top: '-12%',
          left: '-14%',
          background: '#f4c8df',
          opacity: 0.36,
        }}
      />
      <div
        className="watercolor"
        style={{
          width: '62%',
          height: '42%',
          bottom: '-12%',
          right: '-18%',
          background: '#d8b7ec',
          opacity: 0.34,
        }}
      />
      {[
        { t: '21%', l: '18%', s: sm ? 12 : 20 },
        { t: '27%', l: '76%', s: sm ? 9 : 16 },
        { t: '63%', l: '13%', s: sm ? 8 : 14 },
        { t: '70%', l: '82%', s: sm ? 10 : 18 },
      ].map((b, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            top: b.t,
            left: b.l,
            fontSize: b.s,
            color: i % 2 ? '#d8b7ec' : '#8b557a',
            opacity: 0.52,
            animation: 'xp-butterfly 6.4s ease-in-out infinite',
            animationDelay: `${i * 0.55}s`,
          }}
        >
          ⌁
        </span>
      ))}
      <div
        style={{
          position: 'absolute',
          top: '23%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: sm ? '40%' : '46%',
          animation: 'xp-float 5.6s ease-in-out infinite',
        }}
      >
        <svg viewBox="0 0 120 100" style={{ width: '100%', display: 'block' }}>
          <path d="M58 50 C30 18 8 34 18 62 C25 84 48 69 58 52" fill="#f4c8df" opacity=".82" />
          <path d="M62 50 C90 18 112 34 102 62 C95 84 72 69 62 52" fill="#d8b7ec" opacity=".86" />
          <path d="M58 54 C34 86 16 80 22 58 C28 41 48 49 58 54" fill="#f6d8e8" opacity=".9" />
          <path d="M62 54 C86 86 104 80 98 58 C92 41 72 49 62 54" fill="#e7c9f3" opacity=".9" />
          <rect x="57" y="38" width="6" height="30" rx="3" fill="#8b557a" />
          <path
            d="M58 38 Q52 27 44 24M62 38 Q68 27 76 24"
            stroke="#8b557a"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div
        style={{
          position: 'absolute',
          top: '7%',
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: 'Outfit,sans-serif',
          fontSize: sm ? 5 : 8,
          letterSpacing: '0.36em',
          textTransform: 'uppercase',
          color: '#8b557a',
          fontWeight: 700,
        }}
      >
        Baby Shower
      </div>
      <div
        style={{ position: 'absolute', top: '54%', left: 0, right: 0, textAlign: 'center', padding: '0 10%' }}
      >
        <div className="script" style={{ fontSize: sm ? 8 : 15, color: '#8b557a' }}>
          un amor hermoso
        </div>
        <div className="display" style={{ fontSize: sm ? 16 : 31, color: '#6f4664', lineHeight: 0.95 }}>
          está por volar
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: '7%', left: 0, right: 0, textAlign: 'center' }}>
        <div className="display" style={{ fontSize: sm ? 9 : 17, color: '#6f4664', letterSpacing: '0.08em' }}>
          {babyName}
        </div>
        <div
          style={{
            fontFamily: 'Outfit,sans-serif',
            fontSize: sm ? 5 : 8,
            letterSpacing: '0.22em',
            color: '#8b557a',
            marginTop: sm ? 2 : 5,
          }}
        >
          {date}
        </div>
        {!sm && (
          <div className="script" style={{ fontSize: 11, color: '#8b557a', marginTop: 3 }}>
            {place}
          </div>
        )}
      </div>
    </div>
  );
}
