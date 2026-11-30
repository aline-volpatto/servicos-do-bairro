import { describe, expect, it } from 'vitest';
import {
  categoryMeta,
  escapeHtml,
  homeMeta,
  homeStructuredData,
  notFoundMeta,
  professionalMeta,
  professionalStructuredData,
  renderHead,
  toJsonLd,
} from './seo.js';
import { prepareProfessionals } from './professionals.js';

const [pro] = prepareProfessionals([
  {
    id: '7',
    nome: 'Joana "Doces" <Silva>',
    categorias: ['Bolos e Doces'],
    telefones: ['(48) 9 9999-1234'],
    descricao: 'Bolos de aniversário',
  },
]);

describe('metadados das páginas', () => {
  it('home com título e descrição de até 160 caracteres', () => {
    const meta = homeMeta();
    expect(meta.title).toMatch(/Bosque da Mata/);
    expect(meta.description.length).toBeLessThanOrEqual(160);
    expect(meta.index).toBe(true);
  });
  it('categoria cita a quantidade, o nome e a cidade', () => {
    const meta = categoryMeta({ nome: 'Pedreiro', slug: 'pedreiro', total: 2 });
    expect(meta.path).toBe('/categoria/pedreiro');
    expect(meta.title).toBe('Pedreiro em Tijucas/SC · Bosque da Mata');
    expect(meta.description).toMatch(/^2 profissionais de Pedreiro/);
  });
  it('profissional inclui categoria, descrição e telefone formatado', () => {
    const meta = professionalMeta(pro);
    expect(meta.path).toBe('/profissional/7');
    expect(meta.description).toMatch(/Bolos de aniversário/);
    expect(meta.description).toMatch(/\(48\) 99999-1234/);
    expect(meta.description.length).toBeLessThanOrEqual(160);
  });
  it('404 não é indexado', () => expect(notFoundMeta().index).toBe(false));
});

describe('segurança do HTML gerado', () => {
  it('escapeHtml neutraliza tags e aspas', () => {
    expect(escapeHtml(`<script>"x"&'y'`)).toBe('&lt;script&gt;&quot;x&quot;&amp;&#39;y&#39;');
  });
  it('JSON-LD não deixa fechar a tag script', () => {
    expect(toJsonLd({ a: '</script><script>alert(1)</script>' })).not.toContain('</script>');
  });
  it('renderHead escapa dados do cadastro', () => {
    const head = renderHead(professionalMeta(pro), professionalStructuredData(pro));
    expect(head).not.toContain('<Silva>');
    expect(head).toContain('&lt;Silva&gt;');
    expect(head).toContain('<link rel="canonical" href="https://servicosbosquedamata.netlify.app/profissional/7" />');
    expect(head).toContain('property="og:image"');
    expect(head).toContain('application/ld+json');
  });
  it('404 sem canonical e com noindex', () => {
    const head = renderHead(notFoundMeta());
    expect(head).not.toContain('canonical');
    expect(head).toContain('noindex');
  });
});

describe('dados estruturados', () => {
  it('site com busca e categorias', () => {
    const data = homeStructuredData([{ nome: 'Pedreiro', slug: 'pedreiro', total: 1 }]);
    expect(data['@type']).toBe('WebSite');
    expect(data.potentialAction.target).toContain('?q={search_term_string}');
    expect(data.hasPart[0].url).toBe('https://servicosbosquedamata.netlify.app/categoria/pedreiro');
  });
  it('profissional como LocalBusiness com telefone internacional', () => {
    const data = professionalStructuredData(pro);
    expect(data['@type']).toBe('LocalBusiness');
    expect(data.telephone).toEqual(['+5548999991234']);
  });
});
