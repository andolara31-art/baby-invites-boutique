import {
  DulceEsperaMock,
  JardinMock,
  MilagroMock,
  CelestialMock,
  SafariMock,
  CoquetteMock,
} from './InvitationCards.jsx';

export function StyleMock({ styleId, size = 'lg', babyName, date, place, palette }) {
  const props = { size, babyName, date, place };
  const mock = {
    honey: <DulceEsperaMock {...props} />,
    floral: <JardinMock {...props} />,
    minimal: <MilagroMock {...props} />,
    celestial: <CelestialMock {...props} />,
    safari: <SafariMock {...props} />,
    coquette: <CoquetteMock {...props} />,
  }[styleId] || <JardinMock {...props} />;

  if (!palette) return mock;
  return (
    <div
      className="palette-preview"
      style={{
        '--invite-bg': palette.bg,
        '--invite-accent': palette.accent,
        '--invite-secondary': palette.secondary,
        '--invite-text': palette.text,
        '--invite-soft': palette.soft || palette.secondary,
      }}
    >
      {mock}
    </div>
  );
}
