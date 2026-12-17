import { useState, useEffect, useRef } from 'react';
import {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakToggle,
  TweakRadio,
  TweakSelect,
} from './settings/TweaksPanel.jsx';
import { INVITATION_STYLES, STYLE_BY_ID, getStylePalettes } from './data/catalog.js';
import { getLiveInviteData, makeBusinessWhatsappUrl } from './lib/invitation.js';
import { SceneHero } from './sections/Hero.jsx';
import { SceneCollectionIntro } from './sections/Collection.jsx';
import { SceneDemo } from './sections/Personalizer.jsx';
import { SceneHowWorks, SceneIncludes } from './sections/Features.jsx';
import { ScenePrice } from './sections/Price.jsx';
import { SceneCompare } from './sections/Comparison.jsx';
import { SceneViral } from './sections/Sharing.jsx';
import { SceneCTA } from './sections/Contact.jsx';
import { StageLeft, STAGE_BG, SCENES_META } from './sections/Stage.jsx';
import { PublicInvitationPage } from './invitation/PublicInvitationPage.jsx';

function App() {
  const [tweaks, setTweaks] = useTweaks({ showAdmin: false, snapScroll: true, stagePalette: 'dark' });
  const [collection, setCollection] = useState('floral');
  const [demoPalette, setDemoPalette] = useState(getStylePalettes(STYLE_BY_ID.floral)[0]);
  const [selectedPalettes, setSelectedPalettes] = useState({
    floral: getStylePalettes(STYLE_BY_ID.floral)[0],
  });
  const [liveFields, setLiveFields] = useState({
    baby: '',
    date: '',
    time: '',
    place: '',
    address: '',
    whatsapp: '',
  });
  const [activeIdx, setActiveIdx] = useState(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const fn = () => {
      const center = el.scrollTop + el.clientHeight * 0.45;
      const children = Array.from(el.children);
      const i = children.reduce(
        (best, child, index) => {
          const dist = Math.abs(child.offsetTop - center);
          return dist < best.dist ? { index, dist } : best;
        },
        { index: 0, dist: Infinity },
      ).index;
      setActiveIdx(Math.max(0, Math.min(SCENES_META.length - 1, i)));
    };
    el.addEventListener('scroll', fn, { passive: true });
    fn();
    return () => el.removeEventListener('scroll', fn);
  }, []);

  const goTo = (i) => {
    const el = scrollRef.current;
    if (!el) return;
    const target = el.children[i];
    el.scrollTo({ top: target ? target.offsetTop : i * el.clientHeight, behavior: 'smooth' });
  };

  const chooseCollection = (styleId, palette) => {
    const style = STYLE_BY_ID[styleId] || STYLE_BY_ID.floral;
    const chosenPalette = palette || selectedPalettes[style.id] || getStylePalettes(style)[0];
    setCollection(style.id);
    setDemoPalette(chosenPalette);
    setSelectedPalettes((current) => ({ ...current, [style.id]: chosenPalette }));
  };

  const orderStyle = (styleId, palette) => {
    const style = STYLE_BY_ID[styleId] || STYLE_BY_ID.floral;
    const data = getLiveInviteData(style.id, liveFields);
    const hasTypedData = Object.values(liveFields).some((value) => String(value || '').trim());
    const paletteText = palette ? ` paleta ${palette.name}` : '';
    const details = hasTypedData ? ` Datos: ${data.baby} · ${data.date} · ${data.time} · ${data.place}.` : '';
    window.open(
      makeBusinessWhatsappUrl(
        `Hola, quiero una invitación digital estilo ${style.name}${paletteText}.${details}`,
      ),
      '_blank',
    );
  };

  return (
    <div className="boutique-stage" style={{ background: STAGE_BG[tweaks.stagePalette] }}>
      <StageLeft activeScene={SCENES_META[activeIdx].id} goTo={goTo} />

      <div className="brand-mark">
        <div className="b1">Baby Invites</div>
        <div className="b2">Boutique · Vol. 01</div>
      </div>
      <div className="reel-meta">
        <div className="num">{String(activeIdx + 1).padStart(2, '0')}</div>
        <div>{SCENES_META[activeIdx].name}</div>
        <div style={{ opacity: 0.45 }}>de {SCENES_META.length}</div>
      </div>
      <div className="outside-controls">
        {SCENES_META.map((s, i) => (
          <button
            key={s.id}
            className={`scene-jumper ${i === activeIdx ? 'active' : ''}`}
            onClick={() => goTo(i)}
            title={s.name}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <div className="phone">
        <div className="statusbar">
          <span>9:41</span>
          <div className="right">
            <span style={{ fontSize: 10 }}>●●●●●</span>
            <span style={{ marginLeft: 3 }}>5G</span>
            <svg viewBox="0 0 24 12" width="18" height="9" style={{ marginLeft: 2 }}>
              <rect
                x="0.5"
                y="1"
                width="19"
                height="10"
                rx="2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <rect x="2" y="2.5" width="14" height="7" rx="1" fill="currentColor" />
              <rect x="20" y="4" width="2" height="4" fill="currentColor" />
            </svg>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="phone-scroll"
          style={{ scrollSnapType: tweaks.snapScroll ? 'y mandatory' : 'none' }}
        >
          <SceneHero onJump={() => goTo(3)} />
          <SceneDemo
            collection={collection}
            setCollection={chooseCollection}
            liveFields={liveFields}
            setLiveFields={setLiveFields}
            selectedPalette={demoPalette}
            onViewStyles={() => goTo(3)}
          />
          <SceneHowWorks />
          <SceneCollectionIntro
            onTryDemo={(c, palette) => {
              chooseCollection(c, palette);
              goTo(1);
            }}
            onOrderStyle={orderStyle}
          />
          <SceneCompare />
          <SceneIncludes />
          <ScenePrice />
          <SceneViral />
          <SceneCTA />
        </div>

        {tweaks.showAdmin && (
          <div
            style={{
              position: 'absolute',
              bottom: 14,
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'rgba(20,14,10,0.9)',
              color: '#f5e9d8',
              padding: '6px 14px',
              borderRadius: 100,
              fontSize: 8,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              zIndex: 60,
            }}
          >
            ⚙ admin · personalizar datos
          </div>
        )}
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Stage">
          <TweakSelect
            label="Backdrop"
            value={tweaks.stagePalette}
            onChange={(v) => setTweaks({ stagePalette: v })}
            options={[
              { value: 'dark', label: 'Editorial dark' },
              { value: 'cream', label: 'Warm cream' },
              { value: 'blush', label: 'Blush rose' },
            ]}
          />
          <TweakToggle
            label="Snap scroll"
            value={tweaks.snapScroll}
            onChange={(v) => setTweaks({ snapScroll: v })}
          />
        </TweakSection>
        <TweakSection label="Demo">
          <TweakRadio
            label="Colección"
            value={collection}
            onChange={chooseCollection}
            options={INVITATION_STYLES.map((style) => ({
              value: style.id,
              label: style.shortName.slice(0, 3),
            }))}
          />
        </TweakSection>
        <TweakSection label="Internal">
          <TweakToggle
            label="Admin badge"
            value={tweaks.showAdmin}
            onChange={(v) => setTweaks({ showAdmin: v })}
          />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

function Root() {
  const isPublicInvitation = window.location.pathname.replace(/\/+$/, '') === '/invitacion';
  return isPublicInvitation ? <PublicInvitationPage /> : <App />;
}

export default Root;
