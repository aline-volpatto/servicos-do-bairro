import { normalizeText } from './text.js';

export const SEARCH_MIN_LENGTH = 2;
export const SEARCH_MAX_LENGTH = 50;
// Letras (com acento), números, espaço, hífen e apóstrofo.
const ALLOWED_PATTERN = /^[\p{L}\p{N}\s'-]*$/u;

/**
 * Valida o termo digitado. Retorna { valid, value, error }.
 * value é o termo limpo (sem espaços extras), pronto para filtrar.
 */
export function validateSearchTerm(raw) {
  const value = String(raw ?? '').replace(/\s+/g, ' ').trim();

  if (value.length === 0) return { valid: false, value, error: '' };
  if (value.length > SEARCH_MAX_LENGTH) {
    return { valid: false, value, error: `Use no máximo ${SEARCH_MAX_LENGTH} caracteres.` };
  }
  if (!ALLOWED_PATTERN.test(value)) {
    return { valid: false, value, error: 'Use apenas letras, números e espaços.' };
  }
  if (value.length < SEARCH_MIN_LENGTH) {
    return { valid: false, value, error: `Digite pelo menos ${SEARCH_MIN_LENGTH} letras.` };
  }
  return { valid: true, value, error: '' };
}

/** Filtra profissionais por nome ou categoria (ignora acentos e maiúsculas). */
export function searchProfessionals(professionals, term) {
  const query = normalizeText(term);
  if (!query) return [];
  return professionals.filter(
    (p) => normalizeText(p.nome).includes(query) || normalizeText(p.categoria).includes(query),
  );
}
