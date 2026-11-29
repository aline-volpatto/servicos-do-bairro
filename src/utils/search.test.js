import { describe, expect, it } from 'vitest';
import { searchProfessionals, validateSearchTerm, SEARCH_MAX_LENGTH } from './search.js';
import { prepareProfessionals } from './professionals.js';

describe('validateSearchTerm', () => {
  it('vazio não é erro, só não busca', () => {
    expect(validateSearchTerm('   ')).toEqual({ valid: false, value: '', error: '' });
  });
  it('exige mínimo de 2 letras', () => expect(validateSearchTerm('a').error).toMatch(/pelo menos/));
  it('limita o tamanho máximo', () => {
    expect(validateSearchTerm('a'.repeat(SEARCH_MAX_LENGTH + 1)).error).toMatch(/no máximo/);
  });
  it.each([
    '<script>',
    '"><img src=x onerror=alert(1)>',
    'javascript:alert(1)',
    'a"; drop',
    '{{x}}',
    'ab/cd',
    '%00ab',
    'ab\u0000cd',
    '😀😀',
  ])('bloqueia caracteres especiais: %s', (v) => {
    const r = validateSearchTerm(v);
    expect(r.valid).toBe(false);
    expect(r.error).toMatch(/apenas letras/);
  });
  it('aceita acentos, números, hífen e apóstrofo e normaliza espaços', () => {
    expect(validateSearchTerm("  João   D'Ávila-2 ")).toEqual({ valid: true, value: "João D'Ávila-2", error: '' });
  });
  it('aceita acento digitado em forma decomposta (NFD)', () => {
    expect(validateSearchTerm('água').valid).toBe(true);
  });
});

describe('searchProfessionals', () => {
  const list = prepareProfessionals([
    { id: '1', nome: 'Volt Instalações', categorias: ['Elétrica / Eletricista'], telefones: ['48999991234'] },
    { id: '2', nome: 'Dolly', categorias: ['Revendedores'], telefones: ['47991935142'], descricao: 'Natura, Boticário' },
  ]);
  it('busca por categoria ignorando acento e caixa', () => {
    expect(searchProfessionals(list, 'ELETRIC')).toHaveLength(1);
  });
  it('busca pela descrição (ex.: marca revendida)', () => {
    expect(searchProfessionals(list, 'boticario')[0].nome).toBe('Dolly');
  });
  it('termo vazio retorna lista vazia', () => expect(searchProfessionals(list, '')).toEqual([]));
});
