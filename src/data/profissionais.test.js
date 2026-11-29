// Protege o arquivo de dados: se um cadastro estiver errado, o CI falha e o deploy não acontece.
import { describe, expect, it } from 'vitest';
import raw from './profissionais.json';
import { isValidProfessional } from '../utils/professionals.js';

describe('profissionais.json', () => {
  it('é uma lista', () => expect(Array.isArray(raw)).toBe(true));

  it.each(raw.map((p, i) => [i + 1, p.nome ?? '(sem nome)', p]))(
    'cadastro nº %i (%s) está completo e com telefone válido',
    (_, __, item) => expect(isValidProfessional(item)).toBe(true),
  );

  it('não tem ids repetidos', () => {
    const ids = raw.map((p) => String(p.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
});
