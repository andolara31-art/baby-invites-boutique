import test from 'node:test';
import assert from 'node:assert/strict';
import {
  decodeInvitePayload,
  encodeInvitePayload,
  getLiveInviteData,
  makeCalendarUrl,
  makeMapsUrl,
  makeWhatsappUrl,
  sanitizeInvitePayload,
} from '../src/lib/invitation.js';

const fields = {
  baby: 'Sofía & José 🌻',
  date: '2027-12-31',
  time: '22:30',
  place: 'Salón del Río',
  address: 'San José, Costa Rica',
  whatsapp: '+506 0000-0000',
};

for (const style of ['floral', 'safari', 'honey', 'celestial', 'coquette', 'minimal']) {
  test(`round trip for ${style} invitations`, () => {
    const data = getLiveInviteData(style, fields);
    const code = encodeInvitePayload(data);
    assert.match(code, /^[\w-]+$/);
    const decoded = decodeInvitePayload(code);
    assert.equal(decoded.style, style);
    assert.equal(decoded.baby, fields.baby);
    assert.equal(decoded.dateInput, fields.date);
    assert.equal(decoded.address, fields.address);
    assert.equal(decoded.whatsapp, '50600000000');
  });
}

test('rejects broken links and oversized payloads', () => {
  for (const code of [null, '', '%%%', 'abc', 'a'.repeat(3001)]) {
    assert.equal(decodeInvitePayload(code), null);
  }
});

test('normalizes user input and falls back to a registered style', () => {
  const data = sanitizeInvitePayload({ style: 'unknown', baby: ' <Sara> ', address: 'a'.repeat(200) });
  assert.equal(data.style, 'floral');
  assert.equal(data.baby, 'Sara');
  assert.equal(data.address.length, 120);
});

test('calendar event rolls over into the new year', () => {
  const data = getLiveInviteData('honey', fields);
  const params = new URL(makeCalendarUrl(data)).searchParams;
  assert.equal(params.get('dates'), '20271231T223000/20280101T013000');
  assert.equal(params.get('text'), 'Baby Shower de ' + fields.baby);
});

test('external links preserve names and addresses', () => {
  const data = getLiveInviteData('honey', fields);
  const message = new URL(makeWhatsappUrl(data));
  assert.equal(message.pathname, '/50600000000');
  assert.ok(message.searchParams.get('text').endsWith(fields.baby));
  assert.equal(new URL(makeMapsUrl(data)).searchParams.get('query'), fields.address + ', ' + fields.place);
});
