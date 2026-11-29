import { describe, expect, it } from 'vitest';
import { searchProfessionals, validateSearchTerm, SEARCH_MAX_LENGTH } from './search.js';

describe('validateSearchTerm', () => {
  it('vazio não é erro, só não busca', () => {
    expect(validateSearchTerm('   ')).toEqual({ valid: false, value: '', error: '' });
  });
  it('exige mínimo de 2 letras', () => {
    expect(validateSearchTerm('a').error).toMatch(/pelo menos/);
  });
  it('limita o tamanho máximo', () => {
    expect(validateSearchTerm('a'.repeat(SEARCH_MAX_LENGTH + 1)).error).toMatch(/no máximo/);
  });
  it.each(['<script>', 'a"; drop', '{{x}}', 'ab/cd', '%00ab'])('bloqueia caracteres especiais: %s', (v) => {
    const r = validateSearchTerm(v);
    expect(r.valid).toBe(false);
    expect(r.error).toMatch(/apenas letras/);
  });
  it('aceita acentos, números, hífen e apóstrofo e normaliza espaços', () => {
    expect(validateSearchTerm('  João   D\'Ávila-2 ')).toEqual({ valid: true, value: "João D'Ávila-2", error: '' });
  });
});

describe('searchProfessionals', () => {
  const list = [
    { nome: 'Carlos Souza', categoria: 'Eletricista' },
    { nome: 'Lúcia Martins', categoria: 'Costureira' },
  ];
  it('busca por categoria ignorando acento e caixa', () => {
    expect(searchProfessionals(list, 'ELÉTRIC')).toHaveLength(1);
  });
  it('busca por nome sem acento', () => {
    expect(searchProfessionals(list, 'lucia')[0].nome).toBe('Lúcia Martins');
  });
  it('termo vazio retorna lista vazia', () => expect(searchProfessionals(list, '')).toEqual([]));
});
