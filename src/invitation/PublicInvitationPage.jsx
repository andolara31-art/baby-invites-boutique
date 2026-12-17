import { useState, useEffect, useCallback } from 'react';
import {
  makeInviteDataFromPayload,
  decodeInvitePayload,
  makeWhatsappUrl,
  makeMapsUrl,
  makeCalendarUrl,
} from '../lib/invitation.js';
import { WhatsappIcon } from './Controls.jsx';
import { XP_SCENES, FineIcon } from './Scenes.jsx';
import { InviteDemo } from './InviteDemo.jsx';

function PublicUnavailable() {
  return (
    <div className="public-invite-page">
      <div className="public-unavailable">
        <div className="eyebrow" style={{ color: '#d4a574', marginBottom: 10 }}>
          Baby Invites
        </div>
        <h1 className="display">Esta invitación no está disponible.</h1>
        <p>El link puede estar incompleto o haber sido copiado con error.</p>
      </div>
    </div>
  );
}

export function PublicInvitationPage() {
  const params = new URLSearchParams(window.location.search);
  const payload = decodeInvitePayload(params.get('data'));
  const data = makeInviteDataFromPayload(payload);
  const [step, setStep] = useState(0);
  const [manualTick, setManualTick] = useState(0);
  const [musicOn, setMusicOn] = useState(true);
  const [shareDone, setShareDone] = useState(false);

  useEffect(() => {
    if (!data) return;
    const id = setInterval(() => setStep((s) => (s + 1) % XP_SCENES.length), 3000);
    return () => clearInterval(id);
  }, [data?.style, manualTick]);

  useEffect(() => {
    if (!data) return;
    const previousTitle = document.title;
    document.title = `Baby Shower de ${data.baby} | Baby Invites Boutique`;
    return () => {
      document.title = previousTitle;
    };
  }, [data?.baby]);

  const setInviteStep = useCallback((next) => {
    setStep((prev) => (typeof next === 'function' ? next(prev) : next));
    setManualTick((t) => t + 1);
  }, []);

  const sharePublicInvite = async () => {
    if (!data) return;
    const shareData = {
      title: `Baby Shower de ${data.baby}`,
      text: `Te comparto la invitación al baby shower de ${data.baby}.`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
      }
      setShareDone(true);
      window.setTimeout(() => setShareDone(false), 1800);
    } catch {
      setShareDone(false);
    }
  };

  if (!data) return <PublicUnavailable />;

  return (
    <div className="public-invite-page">
      <div className="public-invite-shell">
        <div className="public-invite-meta">
          <div className="eyebrow">{data.name}</div>
          <h1 className="display">Baby Shower de {data.baby}</h1>
          <p>
            {data.date} · {data.time} · {data.place}
          </p>
        </div>

        <div className="public-invite-frame">
          <div className="demo-screen">
            <InviteDemo
              collection={data.style}
              step={step}
              setStep={setInviteStep}
              data={data}
              musicOn={musicOn}
            />
          </div>
        </div>

        <div className="public-actions">
          <button
            className="public-action primary"
            onClick={() => window.open(makeWhatsappUrl(data), '_blank')}
          >
            <WhatsappIcon size={15} /> Confirmar asistencia
          </button>
          <button className="public-action" onClick={() => window.open(makeMapsUrl(data), '_blank')}>
            <FineIcon type="pin" size={14} /> Ver ubicación
          </button>
          <button className="public-action" onClick={() => window.open(makeCalendarUrl(data), '_blank')}>
            <FineIcon type="calendar" size={14} /> Agendar
          </button>
          <button className="public-action" onClick={() => setMusicOn((v) => !v)}>
            <FineIcon type="music" size={14} /> {musicOn ? 'Música on' : 'Música off'}
          </button>
          <button className="public-action public-action-share" onClick={sharePublicInvite}>
            <FineIcon type="heart" size={14} /> {shareDone ? 'Link copiado' : 'Compartir'}
          </button>
        </div>
      </div>
    </div>
  );
}
