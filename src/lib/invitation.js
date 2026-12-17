import { CDATA } from '../data/catalog.js';

const LIVE_DEFAULTS = {
  baby: 'Baby Isabella',
  dateInput: '2026-05-26',
  date: '26 · 05 · 2026',
  time: '14:30',
  place: 'Terraza Rosé',
  address: 'Heredia, Costa Rica',
  whatsapp: '50671757171',
};

const BUSINESS_WHATSAPP = '50671757171';

function formatInviteDate(value) {
  if (!value) value = LIVE_DEFAULTS.dateInput;
  const [year, month, day] = value.split('-');
  if (!year || !month || !day) return LIVE_DEFAULTS.date;
  return `${day} · ${month} · ${year}`;
}

export function getLiveInviteData(collection, fields) {
  const style = CDATA[collection] ? collection : 'floral';
  const base = CDATA[style];
  const baby = fields.baby?.trim() || LIVE_DEFAULTS.baby;
  const dateInput = fields.date || LIVE_DEFAULTS.dateInput;
  const date = formatInviteDate(fields.date);
  const time = fields.time || LIVE_DEFAULTS.time;
  const place = fields.place?.trim() || LIVE_DEFAULTS.place;
  const address = fields.address?.trim() || LIVE_DEFAULTS.address;
  const whatsapp = fields.whatsapp?.trim() || LIVE_DEFAULTS.whatsapp;
  return {
    ...base,
    style,
    baby,
    dateInput,
    date,
    time,
    place,
    address,
    city: address,
    whatsapp,
  };
}

function cleanText(value, fallback = '', max = 80) {
  const text = String(value ?? '')
    .replace(/[\u0000-\u001F\u007F<>]/g, '')
    .trim();
  return (text || fallback).slice(0, max);
}

function normalizePhone(value) {
  return String(value ?? '')
    .replace(/\D/g, '')
    .slice(0, 18);
}

export function sanitizeInvitePayload(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const style = CDATA[raw.style] ? raw.style : 'floral';
  const dateInput = /^\d{4}-\d{2}-\d{2}$/.test(String(raw.dateInput || ''))
    ? raw.dateInput
    : LIVE_DEFAULTS.dateInput;
  const time = /^\d{2}:\d{2}$/.test(String(raw.time || '')) ? raw.time : LIVE_DEFAULTS.time;
  return {
    style,
    baby: cleanText(raw.baby, LIVE_DEFAULTS.baby, 48),
    dateInput,
    date: formatInviteDate(dateInput),
    time,
    place: cleanText(raw.place, LIVE_DEFAULTS.place, 80),
    address: cleanText(raw.address, LIVE_DEFAULTS.address, 120),
    whatsapp: normalizePhone(raw.whatsapp),
  };
}

export function makeInviteDataFromPayload(payload) {
  const safe = sanitizeInvitePayload(payload);
  if (!safe) return null;
  const base = CDATA[safe.style];
  return { ...base, ...safe, city: safe.address };
}

export function encodeInvitePayload(payload) {
  const json = JSON.stringify(sanitizeInvitePayload(payload));
  const binary = unescape(encodeURIComponent(json));
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function decodeInvitePayload(encoded) {
  try {
    if (!encoded || encoded.length > 3000) return null;
    const normalized = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
    const json = decodeURIComponent(escape(atob(padded)));
    return sanitizeInvitePayload(JSON.parse(json));
  } catch {
    return null;
  }
}

export function makeInvitationUrl(payload) {
  const code = encodeInvitePayload(payload);
  return `${window.location.origin}/invitacion?data=${code}`;
}

export function makeWhatsappUrl(data) {
  const phone = normalizePhone(data.whatsapp) || BUSINESS_WHATSAPP;
  const text = `Hola, confirmo mi asistencia al baby shower de ${data.baby}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function makeBusinessWhatsappUrl(message) {
  return `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export function makeMapsUrl(data) {
  const query = [data.address, data.place].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function makeCalendarUrl(data) {
  const start = `${data.dateInput.replace(/-/g, '')}T${data.time.replace(':', '')}00`;
  const endDate = new Date(`${data.dateInput}T${data.time}:00`);
  if (Number.isFinite(endDate.getTime())) endDate.setHours(endDate.getHours() + 3);
  const end = Number.isFinite(endDate.getTime())
    ? `${endDate.getFullYear()}${String(endDate.getMonth() + 1).padStart(2, '0')}${String(endDate.getDate()).padStart(2, '0')}T${String(endDate.getHours()).padStart(2, '0')}${String(endDate.getMinutes()).padStart(2, '0')}00`
    : start;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Baby Shower de ${data.baby}`,
    dates: `${start}/${end}`,
    details: `Baby shower de ${data.baby}. Confirma tu asistencia por WhatsApp.`,
    location: [data.place, data.address].filter(Boolean).join(' - '),
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
