import { describe, expect, it } from 'vitest';
import { formatPhone, isMobilePhone, isValidBrazilianPhone, normalizePhone, toTelLink, toWhatsAppLink } from './phone.js';

describe('normalizePhone', () => {
  it.each([
    ['(48) 9 9999-1234', '48999991234'],
    ['(48)3263-0914', '4832630914'],
    ['+55 48 99999-1234', '48999991234'],
    ['(47) 9733-3240', '47997333240'], // celular antigo sem o 9
    ['(47) 9 88-15-7546', '47988157546'],
  ])('%s -> %s', (input, expected) => expect(normalizePhone(input)).toBe(expected));

  it.each(['', '123', '(48)988-4378', '0899999123', '48899991234', '489999912345', null, 'abc'])(
    'rejeita %s',
    (v) => expect(normalizePhone(v)).toBe(''),
  );
});

describe('isValidBrazilianPhone / isMobilePhone', () => {
  it('valida e distingue celular de fixo', () => {
    expect(isValidBrazilianPhone('(48) 3263-0914')).toBe(true);
    expect(isMobilePhone('(48) 9 9999-1234')).toBe(true);
    expect(isMobilePhone('(48) 3263-0914')).toBe(false);
    expect(isMobilePhone('123')).toBe(false);
  });
});

describe('formatPhone', () => {
  it('formata celular e fixo', () => {
    expect(formatPhone('48999991234')).toBe('(48) 99999-1234');
    expect(formatPhone('(48) 3263.0182')).toBe('(48) 3263-0182');
  });
  it('retorna vazio para inválido', () => expect(formatPhone('12')).toBe(''));
});

describe('toWhatsAppLink', () => {
  it('monta link wa.me com DDI 55', () => {
    expect(toWhatsAppLink('(48) 99999-1234')).toBe('https://wa.me/5548999991234');
  });
  it('codifica a mensagem', () => {
    expect(toWhatsAppLink('48999991234', 'Olá & tudo?')).toBe('https://wa.me/5548999991234?text=Ol%C3%A1+%26+tudo%3F');
  });
  it('fixo não tem WhatsApp', () => expect(toWhatsAppLink('(48) 3263-0914')).toBeNull());
  it('não monta link com dado malicioso', () => {
    expect(toWhatsAppLink('javascript:alert(1)')).toBeNull();
    // só os dígitos entram na URL, então lixo ao redor nunca chega ao link
    expect(toWhatsAppLink('48999991234/../evil')).toBe('https://wa.me/5548999991234');
  });
});

describe('toTelLink', () => {
  it('monta tel: para celular e fixo', () => {
    expect(toTelLink('48999991234')).toBe('tel:+5548999991234');
    expect(toTelLink('(48) 3263-0914')).toBe('tel:+554832630914');
  });
  it('inválido retorna null', () => expect(toTelLink('x')).toBeNull());
});
