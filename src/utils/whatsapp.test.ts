import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBookingMessage,
  buildWhatsAppUrl,
  formatPhoneDisplay,
  normalizeBrazilianPhone,
  validateBookingForm,
} from './whatsapp';

test('normalizeBrazilianPhone preserves 55 prefix and strips formatting', () => {
  assert.equal(normalizeBrazilianPhone('43 8445-6269'), '554384456269');
  assert.equal(normalizeBrazilianPhone('554384456269'), '554384456269');
  assert.equal(normalizeBrazilianPhone(''), '');
});

test('formatPhoneDisplay formats 10-digit and 11-digit Brazilian numbers', () => {
  assert.equal(formatPhoneDisplay('4384456269'), '(43) 8445-6269');
  assert.equal(formatPhoneDisplay('554384456269'), '(43) 8445-6269');
  assert.equal(formatPhoneDisplay('43984456269'), '(43) 98445-6269');
});

test('validateBookingForm catches missing required fields', () => {
  const emptyResult = validateBookingForm({
    customerName: '',
    vehicleModel: '',
    serviceTitle: '',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.customerName);
  assert.ok(emptyResult.errors.vehicleModel);
  assert.ok(emptyResult.errors.serviceTitle);

  const validResult = validateBookingForm({
    customerName: 'João Silva',
    vehicleModel: 'Chevrolet Onix 2020',
    serviceTitle: 'Mecânica Geral',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('buildBookingMessage and buildWhatsAppUrl construct properly encoded wa.me URL', () => {
  const msg = buildBookingMessage({
    customerName: 'Maria Souza',
    vehicleModel: 'VW Gol 2019',
    serviceTitle: 'Diagnóstico Automotivo',
    notes: 'Luz da injeção acesa',
  });

  assert.match(msg, /Nome: Maria Souza/);
  assert.match(msg, /Veículo: VW Gol 2019/);
  assert.match(msg, /Serviço: Diagnóstico Automotivo/);
  assert.match(msg, /Observações: Luz da injeção acesa/);

  const url = buildWhatsAppUrl(msg, '43 84456269');
  assert.ok(url.startsWith('https://wa.me/554384456269?text='));
  assert.ok(url.includes(encodeURIComponent('Diagnóstico Automotivo')));
});
