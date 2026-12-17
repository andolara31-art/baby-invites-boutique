import React from 'react';
import { THEMES, CDATA } from '../data/catalog.js';
import {
  XP_SCENES,
  InviteDecor,
  InviteSceneCover,
  InviteSceneMessage,
  InviteSceneDetails,
  InviteSceneLocation,
  InviteSceneConfirm,
} from './Scenes.jsx';

export function InviteDemo({ collection, step, setStep, data: liveData, musicOn = true, palette }) {
  const t = palette
    ? {
        bg1: palette.bg,
        bg2: palette.secondary,
        accent: palette.accent,
        soft: palette.soft || palette.secondary,
        ink: palette.text,
        muted: palette.accent,
      }
    : THEMES[collection];
  const data = liveData || CDATA[collection];
  const next = () => setStep((step + 1) % XP_SCENES.length);
  const scene = XP_SCENES[step];
  const sceneNode = {
    cover: <InviteSceneCover data={data} collection={collection} />,
    message: <InviteSceneMessage data={data} />,
    details: <InviteSceneDetails data={data} />,
    location: <InviteSceneLocation data={data} />,
    confirm: <InviteSceneConfirm />,
  }[scene.id];

  return (
    <div
      className={`invite-xp invite-xp-${collection}`}
      onClick={next}
      style={{
        '--xp-bg1': t.bg1,
        '--xp-bg2': t.bg2,
        '--xp-accent': t.accent,
        '--xp-soft': t.soft,
        '--xp-ink': t.ink,
        '--xp-muted': t.muted,
      }}
      role="button"
      tabIndex="0"
      aria-label="Avanzar demo de invitación"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') next();
      }}
    >
      <InviteDecor collection={collection} />
      <div className="xp-status">
        <span>{data.name}</span>
        <span className="xp-music">
          <span className="xp-wave">
            {[0, 0.2, 0.4].map((d, i) => (
              <span key={i} style={{ animationDelay: `${d}s` }} />
            ))}
          </span>
          {musicOn ? 'Música suave activada' : 'Música pausada'}
        </span>
      </div>
      {React.cloneElement(sceneNode, { key: `${collection}-${scene.id}` })}
      <div className="xp-indicators">
        {XP_SCENES.map((s, i) => (
          <button
            key={s.id}
            className={`xp-dot ${i === step ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setStep(i);
            }}
            title={s.label}
          >
            <span>{s.label}</span>
            <i />
          </button>
        ))}
      </div>
    </div>
  );
}
