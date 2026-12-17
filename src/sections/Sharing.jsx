import { useState, useEffect } from 'react';
import { DulceEsperaMock, JardinMock, MilagroMock } from '../designs/InvitationCards.jsx';

export function SceneViral() {
  const [idx, setIdx] = useState(0);
  const items = [
    { Mock: DulceEsperaMock, name: 'Dulce Espera', tag: 'Honey & Cream', accent: '#7a4f1f' },
    { Mock: JardinMock, name: 'Jardín de Amor', tag: 'Floral Blush', accent: '#8a4f4f' },
    { Mock: MilagroMock, name: 'Pequeño Milagro', tag: 'Minimal Chic', accent: '#a08560' },
  ];
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % 3), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="scene scene-snap bg-night viral-scene">
      <div className="viral-copy">
        <div className="eyebrow" style={{ color: '#d4a574', marginBottom: 6 }}>
          08 · Para ti
        </div>
        <div
          className="display"
          style={{
            fontSize: 'clamp(22px,6.5vw,28px)',
            color: '#f5e9d8',
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
          }}
        >
          Si estás preparando un
        </div>
        <div
          style={{
            fontFamily: 'DM Serif Display',
            fontStyle: 'italic',
            fontSize: 'clamp(32px,9vw,40px)',
            color: '#d4a574',
            lineHeight: 0.9,
            letterSpacing: '-0.03em',
            marginTop: -2,
          }}
        >
          baby shower…
        </div>
        <p style={{ marginTop: 8, fontSize: 13, color: 'rgba(245,233,216,0.65)' }}>esto es para ti.</p>
      </div>

      <div className="viral-invite-stage">
        {items.map((it, i) => (
          <div key={i} className={`viral-slide ${i === idx ? 'active' : ''}`}>
            <it.Mock size="lg" />
          </div>
        ))}
      </div>

      <div className="viral-bottom">
        <div>
          <div className="eyebrow" style={{ fontSize: 8, color: items[idx].accent, marginBottom: 3 }}>
            {String(idx + 1).padStart(2, '0')} / 03
          </div>
          <div className="display" style={{ fontSize: 20, color: '#f5e9d8', lineHeight: 1 }}>
            {items[idx].name}
          </div>
          <div
            style={{ fontSize: 10, color: 'rgba(245,233,216,0.55)', marginTop: 2, letterSpacing: '0.06em' }}
          >
            {items[idx].tag}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 5 }}>
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              style={{
                width: i === idx ? 20 : 5,
                height: 4,
                borderRadius: 2,
                background: i === idx ? '#f5e9d8' : 'rgba(245,233,216,0.22)',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
