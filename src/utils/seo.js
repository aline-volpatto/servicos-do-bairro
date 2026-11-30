import { SITE } from '../config.js';
import { categoryNames } from './professionals.js';
import { formatPhone } from './phone.js';
import { pluralize } from './text.js';

const BRAND = 'Bosque da Mata';
export const siteUrl = SITE.url;
const MAX_DESCRIPTION = 160;

function truncate(text, max = MAX_DESCRIPTION) {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}

const absoluteUrl = (path) => `${SITE.url}${path === '/' ? '/' : path}`;

/** Título, descrição e demais metadados de cada página. Usado no pré-render e no navegador. */
export function homeMeta() {
  return {
    path: '/',
    title: `${BRAND} · Lista de produtos e serviços em ${SITE.cidade}`,
    description: truncate(
      `Encontre produtos e serviços de moradores do Bosque da Mata e do BR Felice, em ${SITE.cidade}: ` +
        'eletricistas, diaristas, comida, beleza, pets e mais. Contato direto por WhatsApp ou telefone.',
    ),
    index: true,
  };
}

export function categoryMeta(category) {
  return {
    path: `/categoria/${category.slug}`,
    title: `${category.nome} em ${SITE.cidade} · ${BRAND}`,
    description: truncate(
      `${pluralize(category.total, 'profissional', 'profissionais')} de ${category.nome} que moram no Bosque da Mata ` +
        `e no BR Felice, em ${SITE.cidade}. Contato direto por WhatsApp ou telefone.`,
    ),
    index: true,
  };
}

export function professionalMeta(professional) {
  const categories = categoryNames(professional).replaceAll(' · ', ', ');
  const extra = professional.descricao ? ` ${professional.descricao}.` : '';
  return {
    path: `/profissional/${professional.id}`,
    title: `${professional.nome} · ${categories} · ${BRAND}`,
    description: truncate(
      `${professional.nome}, ${categories} no Bosque da Mata e BR Felice (${SITE.cidade}).${extra} ` +
        `Fale pelo WhatsApp ou telefone ${formatPhone(professional.telefones[0])}.`,
    ),
    index: SITE.indexarProfissionais,
  };
}

export function notFoundMeta() {
  return { path: '/404', title: `Página não encontrada · ${BRAND}`, description: homeMeta().description, index: false };
}

/** Escapa texto para uso seguro dentro de HTML e atributos. */
export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/** JSON-LD seguro para <script type="application/ld+json"> (impede fechar a tag com "</script>"). */
export function toJsonLd(data) {
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}

export function homeStructuredData(categories) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${BRAND} · Lista de produtos e serviços`,
    url: `${SITE.url}/`,
    inLanguage: 'pt-BR',
    description: homeMeta().description,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE.url}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
    hasPart: categories.map((c) => ({ '@type': 'WebPage', name: c.nome, url: absoluteUrl(`/categoria/${c.slug}`) })),
  };
}

export function professionalStructuredData(professional) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: professional.nome,
    description: professional.descricao || categoryNames(professional),
    url: absoluteUrl(`/profissional/${professional.id}`),
    telephone: professional.telefones.map((t) => `+55${t}`),
    areaServed: { '@type': 'City', name: 'Tijucas', containedInPlace: { '@type': 'State', name: 'Santa Catarina' } },
    knowsAbout: professional.categorias.map((c) => c.nome),
  };
}

/** Monta as tags do <head> de uma página. */
export function renderHead(meta, structuredData) {
  const url = absoluteUrl(meta.path);
  const image = `${SITE.url}/og-image.png`;
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${meta.index ? 'index, follow' : 'noindex, follow'}" />`,
    meta.path === '/404' ? '' : `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="${BRAND} · Produtos e Serviços" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Logo do Parque Residencial Bosque da Mata e o título Lista de produtos e serviços" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    structuredData ? `<script type="application/ld+json">${toJsonLd(structuredData)}</script>` : '',
  ];
  return tags.filter(Boolean).join('\n    ');
}
