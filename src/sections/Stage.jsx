const SCENE_COPY = {
  hero: {
    headline: 'Invitaciones digitales\npara baby shower.',
    sub: 'Personalizadas, animadas y listas para compartir por WhatsApp desde $10.',
  },
  demo: {
    headline: 'Personaliza en vivo\nen segundos.',
    sub: 'Escribe nombre, fecha y lugar mientras la invitación se actualiza dentro del teléfono.',
  },
  steps: {
    headline: 'Tu invitación\nen 3 pasos.',
    sub: 'Elige diseño, envía tus datos y recibe el link listo para compartir.',
  },
  collections: {
    headline: 'Elige el estilo\nque quieres enviar.',
    sub: 'Seis colecciones boutique, personalizadas con los datos de tu evento.',
  },
  compare: {
    headline: 'Más que una\nimagen plana.',
    sub: 'Una invitación interactiva con música, mapa y confirmación.',
  },
  includes: {
    headline: 'Más que una\nimagen.',
    sub: 'Diseño animado, link, WhatsApp, ubicación, calendario y música visual.',
  },
  price: {
    headline: 'Desde $10\nlista en 24h.',
    sub: 'Personalización incluida. Solo envías tus datos y hacemos el resto.',
  },
  viral: {
    headline: 'Lista para\ncompartir.',
    sub: 'Una demo visual que se siente bonita en pantalla y funciona perfecto para reels o WhatsApp.',
  },
  cta: {
    headline: '¿Quieres una\ninvitación así?',
    sub: 'Pídela por WhatsApp y recibe tu experiencia lista en 24h.',
  },
};

export function StageLeft({ activeScene, goTo }) {
  const copy = SCENE_COPY[activeScene] || SCENE_COPY.hero;
  const idx = Math.max(
    0,
    SCENES_META.findIndex((s) => s.id === activeScene),
  );
  return (
    <div className="stage-left">
      <div>
        <div className="stage-left-brand">Baby Invites</div>
        <div className="stage-left-sub">Digital · Baby Shower</div>
      </div>
      <div style={{ width: 32, height: 1, background: 'rgba(212,165,116,0.3)' }} />
      <div>
        <div className="stage-left-headline" style={{ whiteSpace: 'pre-line' }}>
          {copy.headline}
        </div>
        <div className="stage-left-desc">{copy.sub}</div>
      </div>
      <div className="stage-left-divider" />
      <div className="stage-left-scenes" aria-hidden="true">
        <div className="eyebrow" style={{ fontSize: 8, color: '#d4a574' }}>
          {String(idx + 1).padStart(2, '0')} / {SCENES_META.length}
        </div>
        <div style={{ display: 'flex', gap: 5, marginTop: 6 }}>
          {SCENES_META.map((s, i) => (
            <span
              key={s.id}
              style={{
                width: i === idx ? 18 : 5,
                height: 4,
                borderRadius: 3,
                background: i === idx ? '#d4a574' : 'rgba(245,233,216,0.18)',
                transition: 'all 0.2s ease',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export const STAGE_BG = {
  dark: 'radial-gradient(ellipse at 25% 20%, #3a2820 0%, transparent 55%), radial-gradient(ellipse at 80% 75%, #2a1f18 0%, transparent 50%), linear-gradient(180deg, #1a1410 0%, #221814 100%)',
  cream:
    'radial-gradient(ellipse at 30% 20%, #f5e9d8 0%, transparent 55%), radial-gradient(ellipse at 70% 80%, #ead8c4 0%, transparent 50%), linear-gradient(180deg, #efe4d2 0%, #e6d5be 100%)',
  blush:
    'radial-gradient(ellipse at 30% 20%, #fde4e0 0%, transparent 55%), radial-gradient(ellipse at 70% 80%, #f5cfc9 0%, transparent 50%), linear-gradient(180deg, #fbe7e2 0%, #e8b4b0 100%)',
};

export const SCENES_META = [
  { id: 'hero', name: 'Inicio' },
  { id: 'demo', name: 'Demo' },
  { id: 'steps', name: 'Cómo funciona' },
  { id: 'collections', name: 'Colecciones' },
  { id: 'compare', name: 'Antes / Después' },
  { id: 'includes', name: 'Qué incluye' },
  { id: 'price', name: 'Precio' },
  { id: 'viral', name: 'Reel' },
  { id: 'cta', name: 'Pídela' },
];
