import { compareAlphabetically, normalizeText, slugify } from './text.js';
import { normalizePhone } from './phone.js';

const LIMITS = { name: 80, category: 40, description: 80, categories: 5, phones: 3 };

function isText(value, maxLength) {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= maxLength;
}

function isListOf(list, max, check) {
  return Array.isArray(list) && list.length > 0 && list.length <= max && list.every(check);
}

/** Valida um cadastro vindo do JSON. Cadastros inválidos são descartados, não quebram a página. */
export function isValidProfessional(item) {
  return (
    item !== null &&
    typeof item === 'object' &&
    /^[A-Za-z0-9_-]{1,36}$/.test(String(item.id ?? '')) &&
    isText(item.nome, LIMITS.name) &&
    isListOf(item.categorias, LIMITS.categories, (c) => isText(c, LIMITS.category)) &&
    isListOf(item.telefones, LIMITS.phones, (t) => normalizePhone(t) !== '') &&
    (item.descricao === undefined || isText(item.descricao, LIMITS.description)) &&
    (item.whatsapp === undefined || typeof item.whatsapp === 'boolean')
  );
}

function uniqueBy(list, getKey) {
  const seen = new Set();
  return list.filter((item) => {
    const key = getKey(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function toProfessional(raw) {
  return {
    id: String(raw.id),
    nome: raw.nome.trim(),
    descricao: raw.descricao?.trim() ?? '',
    categorias: uniqueBy(
      raw.categorias.map((nome) => ({ nome: nome.trim(), slug: slugify(nome) })),
      (c) => c.slug,
    ),
    telefones: uniqueBy(raw.telefones.map(normalizePhone), (t) => t),
    // whatsapp: false no JSON esconde o botão do WhatsApp mesmo sendo celular
    temWhatsApp: raw.whatsapp !== false,
  };
}

/** Limpa, valida, remove ids repetidos e ordena (por nome) a lista de profissionais. */
export function prepareProfessionals(rawList) {
  if (!Array.isArray(rawList)) return [];
  const valid = uniqueBy(rawList.filter(isValidProfessional), (p) => String(p.id));
  return valid.map(toProfessional).sort((a, b) => compareAlphabetically(a.nome, b.nome));
}

/** Categorias únicas em ordem alfabética, com contagem de profissionais. */
export function getCategories(professionals) {
  const map = new Map();
  for (const p of professionals) {
    for (const { nome, slug } of p.categorias) {
      const current = map.get(slug) ?? { nome, slug, total: 0 };
      current.total += 1;
      map.set(slug, current);
    }
  }
  return [...map.values()].sort((a, b) => compareAlphabetically(a.nome, b.nome));
}

export const findById = (professionals, id) => professionals.find((p) => p.id === String(id)) ?? null;

export const findByCategory = (professionals, slug) =>
  professionals.filter((p) => p.categorias.some((c) => c.slug === slug));

/** Texto pesquisável: nome, descrição e categorias, sem acentos. */
export const searchableText = (p) =>
  normalizeText([p.nome, p.descricao, ...p.categorias.map((c) => c.nome)].join(' '));

export const categoryNames = (p) => p.categorias.map((c) => c.nome).join(' · ');
