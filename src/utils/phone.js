const BRAZIL_DDI = '55';

/** Mantém apenas dígitos. */
export function onlyDigits(value) {
  return String(value ?? '').replace(/\D/g, '');
}

/** Telefone BR válido: DDD (11–99) + 8 dígitos (fixo) ou 9 dígitos começando com 9 (celular). */
export function isValidBrazilianPhone(value) {
  const digits = onlyDigits(value);
  return /^[1-9][1-9](9\d{8}|[2-5]\d{7})$/.test(digits);
}

/** Formata para exibição: (48) 99999-1234 ou (48) 3265-0123. */
export function formatPhone(value) {
  const digits = onlyDigits(value);
  if (!isValidBrazilianPhone(digits)) return '';
  const ddd = digits.slice(0, 2);
  const number = digits.slice(2);
  const splitAt = number.length - 4;
  return `(${ddd}) ${number.slice(0, splitAt)}-${number.slice(splitAt)}`;
}

/** Link wa.me. Retorna null se o telefone for inválido (nunca monta URL com dado sujo). */
export function toWhatsAppLink(value, message = '') {
  const digits = onlyDigits(value);
  if (!isValidBrazilianPhone(digits)) return null;
  const url = new URL(`https://wa.me/${BRAZIL_DDI}${digits}`);
  if (message) url.searchParams.set('text', message);
  return url.toString();
}

export function toTelLink(value) {
  const digits = onlyDigits(value);
  if (!isValidBrazilianPhone(digits)) return null;
  return `tel:+${BRAZIL_DDI}${digits}`;
}

/** WhatsApp só funciona com celular (9 dígitos após o DDD). */
export function isMobilePhone(value) {
  return isValidBrazilianPhone(value) && onlyDigits(value).length === 11;
}
