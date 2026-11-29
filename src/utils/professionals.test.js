import { describe, expect, it } from 'vitest';
import { findByCategory, findById, getCategories, isValidProfessional, prepareProfessionals } from './professionals.js';

const valid = { id: '1', nome: 'Zé', categoria: 'Pedreiro', telefone: '48999991234' };

describe('isValidProfessional', () => {
  it('aceita registro válido', () => expect(isValidProfessional(valid)).toBe(true));
  it.each([
    ['sem nome', { ...valid, nome: '' }],
    ['nome muito longo', { ...valid, nome: 'x'.repeat(81) }],
    ['telefone inválido', { ...valid, telefone: '123' }],
    ['id com caracteres perigosos', { ...valid, id: '../1' }],
    ['categoria não-string', { ...valid, categoria: 42 }],
    ['nulo', null],
  ])('rejeita %s', (_, item) => expect(isValidProfessional(item)).toBe(false));
});

describe('prepareProfessionals', () => {
  it('descarta inválidos, limpa telefone e ordena por nome', () => {
    const out = prepareProfessionals([
      { ...valid, id: '2', nome: 'Bia', telefone: '(48) 99999-0000' },
      { ...valid, telefone: 'x' },
      { ...valid, id: '3', nome: 'Ana' },
    ]);
    expect(out.map((p) => p.nome)).toEqual(['Ana', 'Bia']);
    expect(out[1].telefone).toBe('48999990000');
  });
  it('entrada que não é array vira lista vazia', () => expect(prepareProfessionals({})).toEqual([]));
});

describe('getCategories', () => {
  it('agrupa, conta e ordena em ordem alfabética pt-BR', () => {
    const list = prepareProfessionals([
      { ...valid, id: '1', categoria: 'Pedreiro' },
      { ...valid, id: '2', categoria: 'Árbitro' },
      { ...valid, id: '3', categoria: 'Diarista' },
      { ...valid, id: '4', categoria: 'diarista' },
    ]);
    const cats = getCategories(list);
    expect(cats.map((c) => c.nome)).toEqual(['Árbitro', 'Diarista', 'Pedreiro']);
    expect(cats[1].total).toBe(2);
  });
});

describe('buscas por id e categoria', () => {
  const list = prepareProfessionals([valid]);
  it('findById', () => {
    expect(findById(list, '1').nome).toBe('Zé');
    expect(findById(list, '99')).toBeNull();
  });
  it('findByCategory', () => expect(findByCategory(list, 'pedreiro')).toHaveLength(1));
});

it('prepareProfessionals ignora ids repetidos', () => {
  const out = prepareProfessionals([valid, { ...valid, nome: 'Outro' }]);
  expect(out).toHaveLength(1);
});
