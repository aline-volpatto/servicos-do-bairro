import { compareAlphabetically, slugify } from './text.js';
import { isValidBrazilianPhone, onlyDigits } from './phone.js';

const MAX_NAME_LENGTH = 80;
const MAX_CATEGORY_LENGTH = 40;

function isNonEmptyString(value, maxLength) {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= maxLength;
}

/** Valida um registro vindo do JSON. Registros inválidos são descartados, não quebram a página. */
export function isValidProfessional(item) {
  return (
    item !== null &&
    typeof item === 'object' &&
    /^[A-Za-z0-9_-]{1,36}$/.test(String(item.id ?? '')) &&
    isNonEmptyString(item.nome, MAX_NAME_LENGTH) &&
    isNonEmptyString(item.categoria, MAX_CATEGORY_LENGTH) &&
    isValidBrazilianPhone(item.telefone)
  );
}

/** Limpa, valida e ordena (por nome) a lista de profissionais. */
export function prepareProfessionals(rawList) {
  if (!Array.isArray(rawList)) return [];
  const seenIds = new Set();
  return rawList
    .filter(isValidProfessional)
    .filter((p) => {
      const id = String(p.id);
      if (seenIds.has(id)) return false; // id repetido: mantém só o primeiro
      seenIds.add(id);
      return true;
    })
    .map((p) => ({
      id: String(p.id),
      nome: p.nome.trim(),
      categoria: p.categoria.trim(),
      categoriaSlug: slugify(p.categoria),
      telefone: onlyDigits(p.telefone),
    }))
    .sort((a, b) => compareAlphabetically(a.nome, b.nome));
}

/** Categorias únicas em ordem alfabética, com contagem de profissionais. */
export function getCategories(professionals) {
  const map = new Map();
  for (const p of professionals) {
    const current = map.get(p.categoriaSlug) ?? { nome: p.categoria, slug: p.categoriaSlug, total: 0 };
    current.total += 1;
    map.set(p.categoriaSlug, current);
  }
  return [...map.values()].sort((a, b) => compareAlphabetically(a.nome, b.nome));
}

export const findById = (professionals, id) => professionals.find((p) => p.id === String(id)) ?? null;

export const findByCategory = (professionals, slug) =>
  professionals.filter((p) => p.categoriaSlug === slug);
