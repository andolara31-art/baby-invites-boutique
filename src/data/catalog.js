import { invitationStyles, stylePalettes } from './invitationStyles.ts';

export const INVITATION_STYLES = invitationStyles;

export const STYLE_BY_ID = Object.fromEntries(INVITATION_STYLES.map((style) => [style.id, style]));

const STYLE_PALETTES = stylePalettes;

export function getStylePalettes(style) {
  return (
    STYLE_PALETTES[style.id] || [
      {
        id: 'base',
        name: 'Base',
        bg: style.palette.bg1,
        accent: style.palette.accent,
        secondary: style.palette.bg2,
        soft: style.palette.soft,
        text: style.palette.ink,
      },
    ]
  );
}

export const THEMES = Object.fromEntries(
  INVITATION_STYLES.map((style) => [
    style.id,
    {
      bg1: style.palette.bg1,
      bg2: style.palette.bg2,
      accent: style.palette.accent,
      soft: style.palette.soft,
      ink: style.palette.ink,
      muted: style.palette.muted,
    },
  ]),
);

export const CDATA = Object.fromEntries(
  INVITATION_STYLES.map((style) => [
    style.id,
    {
      name: style.name,
      shortName: style.shortName,
      parents: style.demoData.parents,
      baby: style.demoData.babyName,
      phrase: style.phrase.replace(/\.$/, ''),
      date: style.demoData.date,
      dateInput: style.demoData.dateInput,
      time: style.demoData.time,
      place: style.demoData.place,
      city: style.demoData.address,
      address: style.demoData.address,
      category: style.category,
      description: style.description,
      emotionalTone: style.emotionalTone,
      whatsappMessage: style.whatsappMessage,
    },
  ]),
);
