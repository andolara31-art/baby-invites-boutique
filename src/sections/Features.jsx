export function SceneHowWorks() {
  const steps = [
    { n: '01', title: 'Elige diseño', desc: 'Escoge la colección que va con tu baby shower.' },
    { n: '02', title: 'Envía tus datos', desc: 'Nombre, fecha, lugar, mensaje y canción si quieres música.' },
    { n: '03', title: 'Comparte el link', desc: 'Recibes tu invitación lista para enviar por WhatsApp.' },
  ];
  return (
    <div className="scene scene-snap bg-paper">
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 48,
          right: 16,
          fontFamily: 'DM Serif Display',
          fontStyle: 'italic',
          fontSize: 120,
          color: 'rgba(122,79,31,0.08)',
          lineHeight: 1,
          letterSpacing: '-0.04em',
          pointerEvents: 'none',
          userSelect: 'none',
          zIndex: 0,
        }}
      >
        03
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          padding: '72px 28px 36px',
          position: 'relative',
          zIndex: 2,
          overflow: 'hidden',
        }}
      >
        <div className="eyebrow" style={{ color: '#7a4f1f', marginBottom: 10 }}>
          cómo funciona
        </div>
        <h2
          className="display"
          style={{
            fontSize: 'clamp(30px,8vw,42px)',
            color: '#2a201a',
            lineHeight: 0.95,
            letterSpacing: '-0.025em',
          }}
        >
          Tu invitación
        </h2>
        <div
          style={{
            fontFamily: 'DM Serif Display',
            fontStyle: 'italic',
            fontSize: 'clamp(34px,9vw,48px)',
            color: '#8a4f4f',
            lineHeight: 0.95,
            letterSpacing: '-0.03em',
            marginTop: -3,
          }}
        >
          en 3 pasos.
        </div>
        <p style={{ fontSize: 13, color: '#5a4838', marginTop: 12, lineHeight: 1.55, maxWidth: 420 }}>
          Simple, rápido y sin complicarte con edición o diseño.
        </p>

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 12,
            minHeight: 0,
            marginTop: 18,
          }}
        >
          {steps.map((step) => (
            <div
              key={step.n}
              style={{
                display: 'grid',
                gridTemplateColumns: '46px 1fr',
                gap: 14,
                alignItems: 'start',
                padding: '16px 0',
                borderTop: '1px solid rgba(122,79,31,0.14)',
              }}
            >
              <div
                className="display"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  background: '#2a201a',
                  color: '#f5e9d8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 15,
                }}
              >
                {step.n}
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 500, color: '#2a201a' }}>{step.title}</div>
                <div style={{ fontSize: 12, color: '#6a5848', marginTop: 4, lineHeight: 1.45 }}>
                  {step.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SceneIncludes() {
  const items = [
    { ic: <IcAnim />, label: 'Invitación animada', desc: 'Transiciones suaves entre secciones' },
    { ic: <IcHrt />, label: 'Link compartible', desc: 'Lista para enviar por WhatsApp' },
    { ic: <IcWA />, label: 'Confirmación WhatsApp', desc: 'Tus invitados confirman en un toque' },
    { ic: <IcPin />, label: 'Mapa con ubicación', desc: 'Enlace directo a Google Maps' },
    { ic: <IcCal />, label: 'Agenda automática', desc: 'Guardan el evento al instante' },
    { ic: <IcMusic />, label: 'Música visual', desc: 'Sensación premium sin verse recargada' },
    { ic: <IcHrt />, label: 'Datos editables', desc: 'Nombres, fecha y mensaje personalizados' },
    { ic: <IcAnim />, label: 'Entrega en 24h', desc: 'Solo envías tus datos y hacemos el resto' },
  ];
  return (
    <div className="scene scene-snap bg-paper">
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
        06
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          padding: '72px 28px 0',
          position: 'relative',
          zIndex: 2,
          overflow: 'hidden',
        }}
      >
        <div className="eyebrow" style={{ color: '#7a4f1f', marginBottom: 8 }}>
          qué incluye
        </div>
        <h2
          className="display"
          style={{
            fontSize: 'clamp(28px,8vw,38px)',
            color: '#2a201a',
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
          }}
        >
          Más que una imagen:
        </h2>
        <div
          style={{
            fontFamily: 'DM Serif Display',
            fontStyle: 'italic',
            fontSize: 'clamp(34px,9vw,48px)',
            color: '#8a4f4f',
            lineHeight: 0.95,
            letterSpacing: '-0.03em',
            marginTop: -4,
            marginBottom: 16,
          }}
        >
          una experiencia para tus invitados.
        </div>

        <div style={{ flex: 1, overflow: 'hidden' }}>
          {items.map((it, i) => (
            <div
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: '28px 1fr 20px',
                gap: 12,
                alignItems: 'center',
                padding: '8px 0',
                borderBottom: '1px solid rgba(122,79,31,0.15)',
                borderTop: i === 0 ? '1px solid rgba(122,79,31,0.15)' : 'none',
              }}
            >
              <div style={{ width: 24, height: 24, color: '#7a4f1f', flexShrink: 0 }}>{it.ic}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#2a201a' }}>{it.label}</div>
                <div style={{ fontSize: 10, color: '#6a5848', marginTop: 1 }}>{it.desc}</div>
              </div>
              <div className="script" style={{ fontSize: 15, color: '#7a4f1f' }}>
                ✓
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            padding: '18px 0 36px',
            textAlign: 'center',
            borderTop: '1px solid rgba(122,79,31,0.1)',
            marginTop: 8,
          }}
        >
          <div className="script" style={{ fontSize: 13, color: '#6a5848', marginBottom: 2 }}>
            pago único
          </div>
          <div
            className="display"
            style={{ fontSize: 'clamp(44px,13vw,56px)', color: '#2a201a', lineHeight: 1 }}
          >
            $10
          </div>
          <div
            style={{
              fontSize: 8,
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: '#7a4f1f',
              marginTop: 4,
            }}
          >
            personalización incluida · entrega en 24h
          </div>
        </div>
      </div>
    </div>
  );
}

function IcAnim() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <circle cx="12" cy="6" r="2.5" />
      <path d="M12 8.5v7" strokeDasharray="1.5 1.5" />
      <circle cx="12" cy="18" r="2.5" />
    </svg>
  );
}

function IcMusic() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
    </svg>
  );
}

function IcWA() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 21l1.8-5A8 8 0 1 1 8 19.5L3 21z" />
      <path d="M9 10c0 3 2 5 5 5" />
    </svg>
  );
}

function IcPin() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

function IcCal() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
}

function IcHrt() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
    </svg>
  );
}
