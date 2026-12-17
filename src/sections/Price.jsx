export function ScenePrice() {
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
        07
      </div>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px 28px 44px',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div className="eyebrow" style={{ color: '#7a4f1f', marginBottom: 10 }}>
          precio
        </div>
        <h2
          className="display"
          style={{ fontSize: 'clamp(42px,11vw,72px)', color: '#2a201a', lineHeight: 0.9, letterSpacing: 0 }}
        >
          Desde $10
        </h2>
        <p
          className="script"
          style={{
            fontSize: 'clamp(20px,5vw,30px)',
            color: '#8a4f4f',
            lineHeight: 1.2,
            marginTop: 10,
            maxWidth: 560,
          }}
        >
          Personalización incluida.
        </p>
        <div style={{ marginTop: 28, display: 'grid', gap: 10, maxWidth: 520 }}>
          {[
            'Diseño animado según el estilo elegido',
            'Nombre, fecha, hora, lugar y WhatsApp personalizados',
            'Link compartible listo para enviar',
            'Entrega en 24h',
          ].map((item, i) => (
            <div
              key={item}
              style={{
                display: 'grid',
                gridTemplateColumns: '34px 1fr',
                gap: 12,
                alignItems: 'center',
                padding: '13px 0',
                borderTop: i === 0 ? '1px solid rgba(122,79,31,.16)' : 'none',
                borderBottom: '1px solid rgba(122,79,31,.16)',
              }}
            >
              <div
                className="display"
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: '#2a201a',
                  color: '#f5e9d8',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 14,
                }}
              >
                ✓
              </div>
              <div style={{ fontSize: 14, color: '#4c3a28', lineHeight: 1.35 }}>{item}</div>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 24, color: '#6a5848', fontSize: 14, lineHeight: 1.55, maxWidth: 460 }}>
          Solo envías tus datos. Nosotros hacemos el resto.
        </p>
      </div>
    </div>
  );
}
