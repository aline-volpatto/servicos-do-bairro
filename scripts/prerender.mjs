// Gera um HTML pronto para cada página (SEO, Lighthouse, prévia no WhatsApp) + sitemap.xml e 404.html.
// Roda depois de `vite build` e `vite build --ssr` (veja "build" no package.json).
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

const { render, categories, professionals, seo } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const template = await readFile(join(dist, 'index.html'), 'utf8');

if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('index.html sem os marcadores <!--app-head--> e <!--app-html-->');
}

function page(url, meta, structuredData) {
  return template
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace('<!--app-head-->', seo.renderHead(meta, structuredData))
    .replace('<!--app-html-->', render(url));
}

async function write(path, html) {
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

const pages = [
  { url: '/', meta: seo.homeMeta(), data: seo.homeStructuredData(categories) },
  ...categories.map((c) => ({ url: `/categoria/${c.slug}`, meta: seo.categoryMeta(c) })),
  ...professionals.map((p) => ({
    url: `/profissional/${p.id}`,
    meta: seo.professionalMeta(p),
    data: seo.professionalStructuredData(p),
  })),
];

for (const { url, meta, data } of pages) await write(url, page(url, meta, data));

// 404 de verdade (o netlify.toml devolve este arquivo com status 404)
await writeFile(join(dist, '404.html'), page('/pagina-nao-encontrada', seo.notFoundMeta()));

const SITE_URL = seo.siteUrl;
const today = new Date().toISOString().slice(0, 10);
const indexed = pages.filter((p) => p.meta.index);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexed.map((p) => `  <url><loc>${SITE_URL}${p.url}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
await writeFile(join(dist, 'sitemap.xml'), sitemap);
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

await rm(ssrDir, { recursive: true, force: true });
console.log(`Pré-render: ${pages.length} páginas, 404.html, sitemap.xml (${indexed.length} URLs) e robots.txt`);
