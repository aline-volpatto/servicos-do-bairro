import { describe, expect, it } from 'vitest';
import { formatPhone, isMobilePhone, isValidBrazilianPhone, toTelLink, toWhatsAppLink } from './phone.js';

describe('isValidBrazilianPhone', () => {
  it.each(['48999991234', '(48) 99999-1234', '4832650123'])('aceita %s', (v) => {
    expect(isValidBrazilianPhone(v)).toBe(true);
  });
  it.each(['', '123', '0899999123', '48899991234', '4819999123', '489999912345', null, undefined, 'abc'])(
    'rejeita %s',
    (v) => expect(isValidBrazilianPhone(v)).toBe(false),
  );
});

describe('formatPhone', () => {
  it('formata celular e fixo', () => {
    expect(formatPhone('48999991234')).toBe('(48) 99999-1234');
    expect(formatPhone('4832650123')).toBe('(48) 3265-0123');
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
  it('não monta link com telefone inválido ou malicioso', () => {
    expect(toWhatsAppLink('javascript:alert(1)')).toBeNull();
    // só os dígitos entram na URL, então lixo ao redor nunca chega ao link
    expect(toWhatsAppLink('48999991234/../evil')).toBe('https://wa.me/5548999991234');
  });
});

describe('toTelLink e isMobilePhone', () => {
  it('monta tel:', () => expect(toTelLink('48999991234')).toBe('tel:+5548999991234'));
  it('tel inválido retorna null', () => expect(toTelLink('x')).toBeNull());
  it('distingue celular de fixo', () => {
    expect(isMobilePhone('48999991234')).toBe(true);
    expect(isMobilePhone('4832650123')).toBe(false);
  });
});
