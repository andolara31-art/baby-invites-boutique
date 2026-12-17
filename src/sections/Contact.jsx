import { PeonyCluster } from '../designs/Artwork.jsx';
import { makeBusinessWhatsappUrl } from '../lib/invitation.js';
import { WhatsappIcon } from '../invitation/Controls.jsx';
import { FineIcon } from '../invitation/Scenes.jsx';

export function SceneCTA() {
  return (
    <div className="scene scene-snap bg-paper scene-cta" style={{ display: 'flex', flexDirection: 'column' }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 48,
          right: 16,
          fontFamily: 'DM Serif Display',
          fontStyle: 'italic',
          fontSize: 120,
          color: 'rgba(122,79,31,0.07)',
          lineHeight: 1,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        09
      </div>

      <div className="final-cta-copy">
        <div className="eyebrow" style={{ color: '#7a4f1f', marginBottom: 8 }}>
          pídela hoy
        </div>
        <h2
          className="display"
          style={{
            fontSize: 'clamp(30px,8vw,40px)',
            color: '#2a201a',
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
          }}
        >
          ¿Quieres una invitación así
        </h2>
        <div
          style={{
            fontFamily: 'DM Serif Display',
            fontStyle: 'italic',
            fontSize: 'clamp(34px,10vw,48px)',
            color: '#8a4f4f',
            lineHeight: 0.9,
            letterSpacing: '-0.03em',
            marginTop: -4,
          }}
        >
          para tu baby shower?
        </div>
        <p style={{ marginTop: 12, fontSize: 13, color: '#5a4838', lineHeight: 1.55, maxWidth: 290 }}>
          Solo envías los datos. Nosotros hacemos el resto.
        </p>
      </div>

      <div className="final-invite-wrap">
        <div className="final-invite-card" aria-label="Invitación final animada">
          <div className="final-deco final-deco-1">
            <PeonyCluster />
          </div>
          <div className="final-deco final-deco-2">
            <PeonyCluster />
          </div>
          <div className="final-deco final-deco-3" />
          <div className="final-deco final-deco-4">⌁</div>
          <div className="final-deco final-deco-5">✦</div>
          <div className="final-invite-content">
            <div className="final-invite-line final-invite-kicker" style={{ '--d': '0s' }}>
              BABY SHOWER
            </div>
            <div className="final-invite-line final-invite-headline" style={{ '--d': '0.14s' }}>
              <span className="final-shimmer">Está por florecer</span>
            </div>
            <div className="final-invite-line final-invite-name" style={{ '--d': '0.28s' }}>
              Sofía
            </div>
            <div className="final-invite-line final-invite-date" style={{ '--d': '0.42s' }}>
              24 · 07 · 2026
            </div>
            <div className="final-invite-line final-invite-rule" style={{ '--d': '0.56s' }} />
            <div className="final-invite-line final-invite-meta" style={{ '--d': '0.68s' }}>
              <FineIcon type="music" size={13} /> música suave
            </div>
            <button
              className="final-invite-line compare-after-button"
              style={{ '--d': '0.78s', marginTop: 12 }}
              type="button"
            >
              Confirmar asistencia
            </button>
            <div className="final-invite-line final-invite-copy" style={{ '--d': '0.88s' }}>
              Ubicación + recordatorio en un toque
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 28px 40px', flexShrink: 0, position: 'relative', zIndex: 3 }}>
        <div
          style={{
            background: 'white',
            borderRadius: 16,
            padding: '14px 18px',
            boxShadow: '0 12px 32px -10px rgba(80,50,30,0.22)',
            border: '1px solid rgba(0,0,0,0.04)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}
        >
          <div>
            <div className="eyebrow" style={{ fontSize: 8 }}>
              desde
            </div>
            <div className="display" style={{ fontSize: 32, lineHeight: 1, color: '#2a201a', marginTop: 2 }}>
              $10
            </div>
            <div style={{ fontSize: 8, color: '#6a5848', marginTop: 2, letterSpacing: '0.06em' }}>
              USD · pago único
            </div>
          </div>
          <div style={{ width: 1, alignSelf: 'stretch', background: 'rgba(0,0,0,0.07)', margin: '0 14px' }} />
          <div style={{ textAlign: 'right' }}>
            <div className="script" style={{ fontSize: 12, color: '#8a4f4f' }}>
              entrega
            </div>
            <div className="display" style={{ fontSize: 22, color: '#2a201a', lineHeight: 1 }}>
              24h
            </div>
            <div style={{ fontSize: 8, color: '#6a5848', marginTop: 2, letterSpacing: '0.06em' }}>
              revisiones incluidas
            </div>
          </div>
        </div>
        <button
          onClick={() =>
            window.open(makeBusinessWhatsappUrl('Hola, quiero una invitación de baby shower.'), '_blank')
          }
          className="btn-pill btn-whatsapp"
          style={{ width: '100%', justifyContent: 'center', padding: '17px 24px', fontSize: 13 }}
        >
          <WhatsappIcon size={17} /> Pedir por WhatsApp
        </button>
      </div>
    </div>
  );
}
