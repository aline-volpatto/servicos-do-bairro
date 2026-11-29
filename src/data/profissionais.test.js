// Protege o arquivo de dados: se um cadastro estiver errado, o CI falha e o deploy não acontece.
import { describe, expect, it } from 'vitest';
import raw from './profissionais.json';
import keywords from './palavras-chave.json';
import { isValidProfessional, prepareCategoryKeywords } from '../utils/professionals.js';

describe('profissionais.json', () => {
  it('é uma lista com cadastros', () => {
    expect(Array.isArray(raw)).toBe(true);
    expect(raw.length).toBeGreaterThan(0);
  });

  it.each(raw.map((p, i) => [i + 1, p?.nome ?? '(sem nome)', p]))(
    'cadastro nº %i (%s) está completo e com telefone válido',
    (_, __, item) => expect(isValidProfessional(item)).toBe(true),
  );

  it('não tem ids repetidos', () => {
    const ids = raw.map((p) => String(p.id));
    const repeated = ids.filter((id, i) => ids.indexOf(id) !== i);
    expect(repeated).toEqual([]);
  });

  it('palavras-chave.json só usa categorias que existem e listas válidas', () => {
    const categories = new Set(raw.flatMap((p) => p.categorias));
    const keys = Object.keys(keywords).filter((k) => !k.startsWith('_'));
    expect(keys.filter((k) => !categories.has(k))).toEqual([]);
    expect(prepareCategoryKeywords(keywords).size).toBe(keys.length);
  });
});
