import { useState } from 'react';
import { DulceEsperaMock, JardinMock, MilagroMock } from '../designs/InvitationCards.jsx';
import { StyleMock } from '../designs/StyleMock.jsx';
import { INVITATION_STYLES, getStylePalettes } from '../data/catalog.js';

function StyleProductCard({ style, index, onTryDemo, onOrderStyle }) {
  const palettes = getStylePalettes(style);
  const [activePaletteId, setActivePaletteId] = useState(palettes[0].id);
  const activePalette = palettes.find((p) => p.id === activePaletteId) || palettes[0];
  const cardInk = style.palette.ink === '#fff9ee' ? '#273047' : style.palette.ink;

  return (
    <article
      className="style-card"
      style={{
        '--card-bg': `linear-gradient(145deg, color-mix(in srgb, ${activePalette.bg} 82%, white), ${activePalette.secondary})`,
        '--card-ink': cardInk,
        '--card-accent': activePalette.accent,
        '--active-color': activePalette.accent,
      }}
    >
      <div className="style-card-preview" style={{ animationDelay: `${index * 0.18}s` }}>
        <div className="style-card-preview-shell" style={{ '--active-color': activePalette.accent }}>
          <StyleMock
            styleId={style.id}
            size="sm"
            babyName={style.demoData.babyName}
            date={style.demoData.date}
            place={style.demoData.place}
            palette={activePalette}
          />
        </div>
      </div>
      <div className="style-card-body">
        <div className="style-card-top">
          <div>
            <div className="eyebrow" style={{ fontSize: 7, color: activePalette.accent, marginBottom: 4 }}>
              {style.category} · {activePalette.name}
            </div>
            <h3 className="style-card-name">{style.name}</h3>
          </div>
          <div className="style-card-price">
            desde <strong>${style.price}</strong>
          </div>
        </div>
        <div className="style-card-phrase">"{style.phrase}"</div>
        <p className="style-card-desc">{style.emotionalTone}</p>
        <div className="style-card-swatches" aria-label={`Variantes visuales de ${style.name}`}>
          {palettes.map((palette, idx) => (
            <button
              key={palette.id}
              type="button"
              className={`style-card-swatch ${activePalette.id === palette.id ? 'active' : ''}`}
              style={{
                background: `linear-gradient(135deg, ${palette.bg}, ${palette.accent})`,
                '--active-color': palette.accent,
              }}
              aria-label={`Ver paleta ${palette.name} de ${style.name}`}
              aria-pressed={activePalette.id === palette.id}
              onClick={() => setActivePaletteId(palette.id)}
            />
          ))}
        </div>
        <div className="style-card-actions">
          <button type="button" onClick={() => onTryDemo(style.id, activePalette)}>
            Ver demo
          </button>
          <button type="button" onClick={() => onOrderStyle(style.id, activePalette)}>
            Pedir este estilo
          </button>
        </div>
      </div>
    </article>
  );
}

export function SceneCollectionIntro({ onTryDemo, onOrderStyle }) {
  return (
    <div className="scene scene-snap bg-paper style-catalog-scene">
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
        04
      </div>

      <div className="style-catalog-wrap">
        <div className="style-catalog-head">
          <div className="eyebrow" style={{ color: '#7a4f1f', marginBottom: 10 }}>
            elige tu estilo
          </div>
          <h2
            className="display"
            style={{
              fontSize: 'clamp(34px,7vw,58px)',
              color: '#2a201a',
              lineHeight: 0.92,
              letterSpacing: '-0.02em',
            }}
          >
            Elige el estilo que más se parece al momento que quieres compartir.
          </h2>
          <p>
            Seis colecciones boutique, animadas y listas para convertir tus datos en una invitación digital
            vendible desde $10.
          </p>
        </div>

        <div className="style-catalog-grid">
          {INVITATION_STYLES.map((style, i) => (
            <StyleProductCard
              key={style.id}
              style={style}
              index={i}
              onTryDemo={onTryDemo}
              onOrderStyle={onOrderStyle}
            />
          ))}
        </div>
      </div>

      <div className="scroll-hint" style={{ color: '#7a4f1f', bottom: 22 }}>
        <div>Ver demo</div>
        <div style={{ fontSize: 14 }}>↓</div>
      </div>
    </div>
  );
}
