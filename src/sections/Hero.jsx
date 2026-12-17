import { DulceEsperaMock, JardinMock, CelestialMock } from '../designs/InvitationCards.jsx';

export function SceneHero({ onJump }) {
  return (
    <div className="scene scene-snap bg-night scene-hero">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${12 + i * 17}%`,
            top: '-20px',
            fontSize: 7 + (i % 3) * 2,
            color: ['#d4a574', '#e8b4b0', '#c9a876'][i % 3],
            opacity: 0.45,
            animation: `fall ${9 + i * 1.3}s linear infinite`,
            animationDelay: `${i * 1.6}s`,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          {['❀', '✦', '✦', '❀', '✦'][i]}
        </div>
      ))}

      <div
        className="hero-topbar"
        style={{ paddingTop: 66, padding: '66px 28px 0', position: 'relative', zIndex: 5, flexShrink: 0 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div
            style={{ fontFamily: 'DM Serif Display', fontSize: 12, color: '#f5e9d8', fontStyle: 'italic' }}
          >
            Vol. 01
          </div>
          <div style={{ width: 36, height: 1, background: 'rgba(245,233,216,0.25)' }} />
          <div className="eyebrow hero-top-meta" style={{ color: '#d4a574', fontSize: 8 }}>
            Boutique · 2026
          </div>
        </div>
      </div>

      <div
        className="hero-copy"
        style={{ padding: '14px 28px 0', position: 'relative', zIndex: 5, flexShrink: 0 }}
      >
        <div className="script" style={{ fontSize: 15, color: '#d4a574', marginBottom: 2 }}>
          Desde $10 · Lista en 24h
        </div>
        <h1
          className="display hero-title"
          style={{
            fontSize: 'clamp(34px,6.2vw,46px)',
            color: '#f5e9d8',
            lineHeight: 0.95,
            letterSpacing: '-0.025em',
          }}
        >
          Invitaciones digitales animadas para baby shower.
        </h1>
        <p
          className="script hero-title-em"
          style={{
            fontSize: 'clamp(17px,3vw,22px)',
            color: 'rgba(245,233,216,0.78)',
            lineHeight: 1.35,
            letterSpacing: 0,
            marginTop: 12,
            maxWidth: 520,
          }}
        >
          Personalizadas, con música, ubicación, calendario, confirmación por WhatsApp y link compartible.
        </p>
        <div className="hero-proof-row" aria-label="Beneficios principales">
          <span>Animada</span>
          <span>WhatsApp</span>
          <span>Link real</span>
        </div>
      </div>

      <div
        className="hero-art"
        style={{ flex: 1, position: 'relative', zIndex: 3, minHeight: 0, overflow: 'hidden' }}
      >
        <div
          className="hero-flank"
          style={{
            position: 'absolute',
            left: '12%',
            top: '49%',
            transform: 'translateY(-50%) rotate(-6deg)',
            width: 'min(15vw, 170px)',
            opacity: 0.94,
            filter: 'drop-shadow(0 28px 42px rgba(0,0,0,.42))',
            animation: 'float-1 7s ease-in-out infinite',
            zIndex: 2,
          }}
        >
          <DulceEsperaMock size="lg" babyName="Baby Isabella" date="Domingo 26 de mayo" />
        </div>

        <div
          className="hero-main-card"
          style={{
            position: 'absolute',
            top: '48%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
            width: 'min(20vw, 220px)',
            animation: 'float-2 6s ease-in-out infinite',
            zIndex: 3,
            filter: 'drop-shadow(0 34px 66px rgba(0,0,0,0.58))',
          }}
        >
          <JardinMock size="lg" babyName="Baby Isabella" date="Domingo 26 de mayo" />
        </div>

        <div
          className="hero-flank"
          style={{
            position: 'absolute',
            right: '12%',
            top: '50%',
            transform: 'translateY(-50%) rotate(7deg)',
            width: 'min(15vw, 170px)',
            opacity: 0.94,
            filter: 'drop-shadow(0 28px 42px rgba(0,0,0,.42))',
            animation: 'float-3 7.5s ease-in-out infinite',
            zIndex: 2,
          }}
        >
          <CelestialMock size="lg" babyName="Baby Isabella" date="Domingo 26 de mayo" />
        </div>
      </div>

      <div
        className="hero-bottom"
        style={{
          padding: '16px 28px 44px',
          background: 'linear-gradient(180deg,transparent 0%,rgba(8,5,3,0.92) 45%)',
          position: 'relative',
          zIndex: 5,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 14,
          }}
        >
          <div>
            <div className="eyebrow" style={{ color: '#d4a574', fontSize: 8 }}>
              desde
            </div>
            <div className="display" style={{ fontSize: 34, color: '#f5e9d8', lineHeight: 1, marginTop: 2 }}>
              $10
            </div>
            <div
              style={{ fontSize: 9, color: 'rgba(245,233,216,0.5)', letterSpacing: '0.06em', marginTop: 2 }}
            >
              entrega en 24h
            </div>
          </div>
          <div
            className="script hero-cta-note"
            style={{
              fontSize: 12,
              color: 'rgba(245,233,216,0.78)',
              lineHeight: 1.4,
              textAlign: 'right',
              maxWidth: 155,
            }}
          >
            personalizada
            <br />
            entrega rápida
          </div>
        </div>
        <button
          className="btn-pill btn-light hero-button"
          onClick={onJump}
          style={{ width: 'calc(100% - 24px)', justifyContent: 'space-between', padding: '16px 22px' }}
        >
          <span>Ver estilos boutique</span>
          <span style={{ fontFamily: 'DM Serif Display', fontStyle: 'italic', fontSize: 17 }}>→</span>
        </button>
      </div>
    </div>
  );
}
