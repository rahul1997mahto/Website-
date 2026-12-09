import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  clampSliderPercent,
  computeCardTilt,
  formatWhatsAppMessage,
  isValidIndianPhone,
  validateQuoteForm,
} from './whatsapp';

test('validates Indian mobile numbers across standard formats', () => {
  assert.equal(isValidIndianPhone('93218 54419'), true);
  assert.equal(isValidIndianPhone('+91 93218 54419'), true);
  assert.equal(isValidIndianPhone('09321854419'), true);
  assert.equal(isValidIndianPhone('12345'), false);
  assert.equal(isValidIndianPhone('5123456789'), false);
});

test('validateQuoteForm returns specific field errors when required inputs are invalid', () => {
  const errors = validateQuoteForm({
    name: 'A',
    phone: '123',
    service: '',
    message: '',
  });
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.ok(errors.service);

  const valid = validateQuoteForm({
    name: 'Siddharth Patel',
    phone: '9820112233',
    service: 'Waterproofing',
    message: 'Terrace leakage inspection',
  });
  assert.deepEqual(valid, {});
});

test('buildWhatsAppUrl encodes structured quote message cleanly', () => {
  const url = buildWhatsAppUrl({
    name: 'Meera Joshi',
    phone: '98201 12233',
    service: 'Restoration',
    message: 'Balcony slab repair in Dahisar East',
  });
  assert.ok(url.startsWith('https://wa.me/919321854419?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Meera Joshi/);
  assert.match(decoded, /Restoration/);
  assert.match(decoded, /Balcony slab repair in Dahisar East/);

  const withoutMessage = formatWhatsAppMessage({
    name: 'Amit Rao',
    phone: '9820112233',
    service: 'Civil Work',
    message: '   ',
  });
  assert.equal(withoutMessage.includes('Details:'), false);
});

test('clampSliderPercent keeps split within safe 5..95 bounds', () => {
  assert.equal(clampSliderPercent(-20), 5);
  assert.equal(clampSliderPercent(120), 95);
  assert.equal(clampSliderPercent(48.6), 49);
  assert.equal(clampSliderPercent(Number.NaN), 50);
});

test('computeCardTilt maps normalized coordinates symmetrically', () => {
  assert.deepEqual(computeCardTilt(0, 0, 8), { rotateX: 0, rotateY: 0 });
  assert.deepEqual(computeCardTilt(0.5, -0.5, 8), { rotateX: 8, rotateY: 8 });
  assert.deepEqual(computeCardTilt(-0.5, 0.5, 8), { rotateX: -8, rotateY: -8 });
});
