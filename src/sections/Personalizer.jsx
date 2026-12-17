import { useState, useEffect, useCallback } from 'react';
import { INVITATION_STYLES } from '../data/catalog.js';
import {
  getLiveInviteData,
  sanitizeInvitePayload,
  makeInvitationUrl,
  makeBusinessWhatsappUrl,
} from '../lib/invitation.js';
import { WhatsappIcon } from '../invitation/Controls.jsx';
import { XP_SCENES } from '../invitation/Scenes.jsx';
import { InviteDemo } from '../invitation/InviteDemo.jsx';

export function SceneDemo({
  collection,
  setCollection,
  liveFields,
  setLiveFields,
  selectedPalette,
  onViewStyles,
}) {
  const [step, setStep] = useState(0);
  const [manualTick, setManualTick] = useState(0);
  const [shareLink, setShareLink] = useState('');
  const [copied, setCopied] = useState(false);
  const liveData = getLiveInviteData(collection, liveFields);
  const benefits = [
    { icon: 'music', label: 'Música visual' },
    { icon: 'pin', label: 'Ubicación' },
    { icon: 'whatsapp', label: 'WhatsApp' },
    { icon: 'calendar', label: 'Calendario' },
    { icon: 'heart', label: 'Datos personalizados' },
  ];
  useEffect(() => {
    setStep(0);
  }, [collection]);
  const setInviteStep = useCallback((next) => {
    setStep((prev) => (typeof next === 'function' ? next(prev) : next));
    setManualTick((t) => t + 1);
  }, []);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % XP_SCENES.length), 3000);
    return () => clearInterval(id);
  }, [collection, manualTick]);
  const updateLiveField = (field, value) => {
    setLiveFields((current) => ({ ...current, [field]: value }));
    setCopied(false);
  };
  const currentPayload = () =>
    sanitizeInvitePayload({
      style: collection,
      baby: liveData.baby,
      dateInput: liveData.dateInput,
      time: liveData.time,
      place: liveData.place,
      address: liveData.address,
      whatsapp: liveData.whatsapp,
    });
  const generateInvitationLink = () => {
    const link = makeInvitationUrl(currentPayload());
    setShareLink(link);
    setCopied(false);
  };
  const copyInvitationLink = async () => {
    if (!shareLink) return;
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
    } catch {
      const el = document.getElementById('generated-invite-link');
      if (el) {
        el.select();
        document.execCommand('copy');
        setCopied(true);
      }
    }
  };
  const openPersonalizedWhatsapp = () => {
    const message = `Hola, quiero esta invitación personalizada con estos datos: ${liveData.baby} · ${liveData.date} · ${liveData.time} · ${liveData.place}`;
    window.open(makeBusinessWhatsappUrl(message), '_blank');
  };

  return (
    <div className="scene scene-snap bg-night scene-demo">
      <div className="demo-grid">
        <div className="demo-copy">
          <div>
            <div className="eyebrow" style={{ color: '#d4a574', marginBottom: 8 }}>
              02 · Demo en vivo
            </div>
            <h2
              className="display"
              style={{
                fontSize: 'clamp(32px,6vw,50px)',
                color: '#f5e9d8',
                lineHeight: 0.95,
                letterSpacing: '-0.02em',
              }}
            >
              Personaliza tu invitación en segundos.
            </h2>
            <p
              style={{
                marginTop: 14,
                fontSize: 15,
                color: 'rgba(245,233,216,0.68)',
                lineHeight: 1.55,
                maxWidth: 480,
              }}
            >
              Escribe los datos y mira cómo se crea en vivo.
            </p>
          </div>

          <div className="demo-personalizer" aria-label="Personalización en vivo">
            <div className="demo-form-grid">
              <div className="demo-field">
                <label htmlFor="demo-baby-name">Nombre</label>
                <input
                  id="demo-baby-name"
                  type="text"
                  value={liveFields.baby}
                  placeholder="Nombre del bebé"
                  onChange={(e) => updateLiveField('baby', e.target.value)}
                />
              </div>
              <div className="demo-field">
                <label htmlFor="demo-event-date">Fecha</label>
                <input
                  id="demo-event-date"
                  type="date"
                  value={liveFields.date}
                  placeholder="Fecha del evento"
                  aria-label="Fecha del evento"
                  onChange={(e) => updateLiveField('date', e.target.value)}
                />
              </div>
              <div className="demo-field">
                <label htmlFor="demo-event-time">Hora</label>
                <input
                  id="demo-event-time"
                  type="time"
                  value={liveFields.time}
                  aria-label="Hora del evento"
                  onChange={(e) => updateLiveField('time', e.target.value)}
                />
              </div>
              <div className="demo-field">
                <label htmlFor="demo-event-place">Lugar</label>
                <input
                  id="demo-event-place"
                  type="text"
                  value={liveFields.place}
                  placeholder="Lugar (opcional)"
                  onChange={(e) => updateLiveField('place', e.target.value)}
                />
              </div>
              <div className="demo-field">
                <label htmlFor="demo-event-address">Dirección</label>
                <input
                  id="demo-event-address"
                  type="text"
                  value={liveFields.address}
                  placeholder="Dirección o salón"
                  onChange={(e) => updateLiveField('address', e.target.value)}
                />
              </div>
              <div className="demo-field">
                <label htmlFor="demo-event-whatsapp">WhatsApp</label>
                <input
                  id="demo-event-whatsapp"
                  type="tel"
                  value={liveFields.whatsapp}
                  placeholder="+50671757171"
                  onChange={(e) => updateLiveField('whatsapp', e.target.value)}
                />
              </div>
            </div>
            <p className="demo-live-note">Escribe y mira cómo se crea tu invitación en tiempo real.</p>
          </div>

          <div className="demo-tabs" role="tablist" aria-label="Estilos de invitación">
            {INVITATION_STYLES.map((c) => (
              <button
                key={c.id}
                className={`demo-tab ${collection === c.id ? 'active' : ''}`}
                onClick={() => setCollection(c.id)}
                role="tab"
                aria-selected={collection === c.id}
              >
                {c.shortName}
              </button>
            ))}
          </div>

          <div className="demo-link-actions">
            <button type="button" onClick={generateInvitationLink}>
              Generar link de invitación
            </button>
            <button type="button" onClick={openPersonalizedWhatsapp}>
              Pedir por WhatsApp
            </button>
          </div>

          {shareLink && (
            <div className="demo-share-panel">
              <label htmlFor="generated-invite-link">Link generado</label>
              <div className="demo-share-row">
                <input
                  id="generated-invite-link"
                  readOnly
                  value={shareLink}
                  onFocus={(e) => e.target.select()}
                />
                <button type="button" onClick={copyInvitationLink}>
                  {copied ? 'Copiado' : 'Copiar link'}
                </button>
                <button type="button" onClick={() => window.open(shareLink, '_blank')}>
                  Abrir invitación
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="demo-device-wrap">
          <div className="demo-device-stack">
            <div className="demo-frame demo-device">
              <div className="demo-screen">
                <InviteDemo
                  collection={collection}
                  step={step}
                  setStep={setInviteStep}
                  data={liveData}
                  palette={selectedPalette}
                />
              </div>
            </div>
            <div className="demo-device-caption">Así la verán tus invitados.</div>
            <button className="btn-pill btn-light demo-live-cta" onClick={openPersonalizedWhatsapp}>
              <WhatsappIcon size={15} /> Quiero esta invitación
            </button>
          </div>
        </div>

        <div className="demo-benefits">
          {benefits.map((b) => (
            <div key={b.label} className="demo-benefit">
              <i />
              <span>{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
