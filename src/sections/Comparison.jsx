import { useState, useRef } from 'react';
import { FineIcon } from '../invitation/Scenes.jsx';

function BeforeFlatInvite() {
  return (
    <div className="compare-before-card" aria-label="Invitación plana básica">
      <div style={{ fontSize: 7, color: '#9a9086', marginBottom: 6 }}>imagen enviada por chat</div>
      <div className="compare-before-image">
        <div className="compare-before-stamp">Baby Shower</div>
        <div className="compare-before-title">
          Invitación
          <br />
          simple
        </div>
        <div className="compare-before-lines">
          <span />
          <span />
          <span style={{ width: '72%' }} />
        </div>
        <div style={{ fontSize: 8, marginTop: 12 }}>Sábado 12 · Casa</div>
      </div>
      <div className="compare-before-note">
        <span>sin música</span>
        <span>sin mapa</span>
        <span>sin calendario ni confirmación</span>
      </div>
    </div>
  );
}

function AfterPremiumInvite() {
  return (
    <div className="compare-after-product" aria-label="Invitación digital premium completa">
      <div className="compare-after-item compare-after-kicker" style={{ '--d': '0s' }}>
        BABY SHOWER
      </div>
      <div className="compare-after-item compare-after-headline" style={{ '--d': '0.1s' }}>
        Está por
        <br />
        florecer
      </div>
      <div className="compare-after-item compare-after-name" style={{ '--d': '0.2s' }}>
        Sofía
      </div>
      <div className="compare-after-item compare-after-date" style={{ '--d': '0.3s' }}>
        24 · 07 · 2026
      </div>
      <div className="compare-after-item compare-after-micro" style={{ '--d': '0.4s' }}>
        <FineIcon type="music" size={13} /> música suave
      </div>
      <div
        className="compare-after-item"
        style={{
          '--d': '0.48s',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 6,
          width: 'min(230px, 82%)',
        }}
      >
        {[
          { icon: 'pin', label: 'Ubicación' },
          { icon: 'calendar', label: 'Calendario' },
          { icon: 'whatsapp', label: 'WhatsApp' },
          { icon: 'heart', label: 'Link listo' },
        ].map((item) => (
          <div
            key={item.label}
            className="compare-after-micro"
            style={{ justifyContent: 'center', padding: '5px 8px', fontSize: 8 }}
          >
            <FineIcon type={item.icon} size={11} /> {item.label}
          </div>
        ))}
      </div>
      <div className="compare-after-item compare-after-separator" style={{ '--d': '0.5s' }} />
      <button className="compare-after-item compare-after-button" style={{ '--d': '0.6s' }} type="button">
        Confirmar asistencia
      </button>
      <div className="compare-after-item compare-after-copy" style={{ '--d': '0.7s' }}>
        Ubicación + recordatorio en un toque
      </div>
    </div>
  );
}

export function SceneCompare() {
  const [pos, setPos] = useState(50);
  const trackRef = useRef(null);
  const dragging = useRef(false);
  const onMove = (cx) => {
    if (!trackRef.current) return;
    const r = trackRef.current.getBoundingClientRect();
    setPos(Math.max(6, Math.min(94, ((cx - r.left) / r.width) * 100)));
  };
  return (
    <div className="scene scene-snap bg-night">
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          padding: '68px 28px 36px',
          gap: 14,
          overflow: 'hidden',
        }}
      >
        <div style={{ flexShrink: 0 }}>
          <div className="eyebrow" style={{ color: '#d4a574', marginBottom: 6 }}>
            05 · Antes / Después
          </div>
          <h2
            className="display"
            style={{
              fontSize: 'clamp(24px,6.5vw,34px)',
              color: '#f5e9d8',
              lineHeight: 0.95,
              letterSpacing: '-0.02em',
            }}
          >
            De una imagen plana a una invitación que se puede sentir.
          </h2>
          <p
            style={{
              marginTop: 8,
              fontSize: 13,
              color: 'rgba(245,233,216,0.65)',
              lineHeight: 1.45,
              maxWidth: 520,
            }}
          >
            Envía una experiencia con música, mapa y confirmación en un toque.
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', flexShrink: 0 }}>
          <div
            style={{
              fontSize: 9,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'rgba(245,233,216,0.45)',
              fontWeight: 600,
            }}
          >
            ← ANTES
          </div>
          <div
            style={{
              fontSize: 9,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: '#d4a574',
              fontWeight: 600,
            }}
          >
            DESPUÉS →
          </div>
        </div>

        <div
          ref={trackRef}
          className="compare-track"
          style={{ flex: 1, minHeight: 0, maxHeight: 380, cursor: 'ew-resize' }}
          onMouseDown={() => {
            dragging.current = true;
          }}
          onMouseMove={(e) => {
            if (dragging.current) onMove(e.clientX);
          }}
          onMouseUp={() => {
            dragging.current = false;
          }}
          onMouseLeave={() => {
            dragging.current = false;
          }}
          onTouchStart={() => {
            dragging.current = true;
          }}
          onTouchMove={(e) => onMove(e.touches[0].clientX)}
          onTouchEnd={() => {
            dragging.current = false;
          }}
        >
          <div
            className="compare-side"
            style={{
              background: '#cfc7bd',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              padding: 16,
            }}
          >
            <BeforeFlatInvite />
          </div>

          <div
            className="compare-side"
            style={{
              clipPath: `inset(0 0 0 ${100 - pos}%)`,
              background:
                'radial-gradient(circle at 16% 12%, rgba(255,255,255,.9), transparent 22%), radial-gradient(circle at 86% 84%, rgba(216,183,236,.36), transparent 28%), linear-gradient(180deg,#fff6f2 0%,#f5dcd5 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              padding: '16px 34px 16px 16px',
            }}
          >
            <AfterPremiumInvite />
          </div>

          <div className="compare-handle" style={{ left: `${pos}%` }}>
            <div className="compare-knob">⇆</div>
          </div>
        </div>

        <div
          style={{
            fontSize: 9,
            textAlign: 'center',
            color: 'rgba(245,233,216,0.4)',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            flexShrink: 0,
          }}
        >
          arrastra para comparar
        </div>
      </div>
    </div>
  );
}
