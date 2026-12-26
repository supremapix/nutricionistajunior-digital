import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { JSDOM } from 'jsdom';
import App from '../src/App';
import { ARTICLES_DATA } from '../src/data/contentData';
import { NEIGHBORHOODS_DATA } from '../src/data/neighborhoodsData';
import { LOCAL_GUIDES } from '../src/data/localGuides';
import { PRERENDER_ROUTES } from '../prerender.config.js';

const dist = path.resolve('dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const origin = 'https://www.nutricionistajunior.digital';
const routes = [...new Set([
  ...PRERENDER_ROUTES.map(route => route.path),
  ...ARTICLES_DATA.map(article => `/conteudos/${article.slug}`),
  ...Object.values(NEIGHBORHOODS_DATA).map(info => new URL(info.canonicalUrl).pathname),
  '/evolucao',
  ...LOCAL_GUIDES.map(guide => guide.route),
])];

// The exact React pages are rendered, not a separate crawler-only text version.
HelmetProvider.canUseDOM = false;
for (const route of [...routes, '/404']) {
  const context: any = {};
  const body = renderToString(React.createElement(HelmetProvider, { context }, React.createElement(App, { initialPath: route })));
  const dom = new JSDOM(template);
  const doc = dom.window.document;
  // Remove template metadata owned by Helmet so every URL has one authoritative set.
  doc.head.querySelectorAll('title, meta[name="description"], meta[name="robots"], meta[name="author"], meta[name="theme-color"], meta[name="viewport"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"], script[type="application/ld+json"]').forEach(node => node.remove());
  doc.getElementById('root')!.innerHTML = body;
  // React 19 / Helmet 3 render metadata as native elements. Move these out of the body.
  doc.querySelectorAll('#root title, #root meta, #root link, #root script[type=\"application/ld+json\"]').forEach(node => { node.setAttribute("data-prerender-seo", "true"); doc.head.appendChild(node); });
  // Keep existing entrance animations, but reveal their content when JavaScript is disabled.
  doc.querySelectorAll('#root [style]').forEach(node => { if ((node as HTMLElement).style.opacity === '0') node.setAttribute('data-ssr-reveal', ''); });
  doc.head.insertAdjacentHTML('beforeend', '<noscript><style>[data-ssr-reveal]{opacity:1!important;transform:none!important}</style></noscript>');
  if (!doc.querySelector('#root h1') || doc.querySelector('link[rel="canonical"]')?.getAttribute('href') !== `${origin}${route}`) throw new Error(`Missing rendered page content/SEO: ${route}`);
  const target = route === '/' ? path.join(dist, 'index.html') : route === '/404' ? path.join(dist, '404.html') : path.join(dist, route.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, '<!DOCTYPE html>' + doc.documentElement.outerHTML);
  dom.window.close();
  console.log(`Rendered ${route}`);
}
// Keep sitemap synchronized with actual canonical pages, without invented update dates.
// LASTMOD is set only for routes with a real content edit, dated by that edit (2026-12-05, 2026-12-06, 2026-12-07, 2026-12-08, 2026-12-09, 2026-12-10, 2026-12-11, 2026-12-12, 2026-12-13, 2026-12-14, 2026-12-15, 2026-12-16, 2026-12-17, 2026-12-18, 2026-12-19, 2026-12-20, 2026-12-21, 2026-12-22, 2026-12-23, 2026-12-24, 2026-12-25, 2026-12-26).
const LASTMOD = {
  '/': '2026-12-05',
  '/atendimento': '2026-12-26',
  '/nutricionista-online-em-florianopolis': '2026-12-05',
  '/nutricionista-online-em-joinville': '2026-12-05',
  '/nutricionista-online-em-blumenau': '2026-12-05',
  '/nutricionista-online-em-sao-paulo': '2026-12-06',
  '/nutricionista-online-em-campinas': '2026-12-06',
  '/nutricionista-online-em-santos': '2026-12-06',
  '/nutricionista-online-em-porto-alegre': '2026-12-07',
  '/nutricionista-online-em-caxias-do-sul': '2026-12-07',
  '/nutricionista-online-em-pelotas': '2026-12-07',
  '/sobre': '2026-12-08',
  '/contato': '2026-12-08',
  '/como-funciona': '2026-12-08',
  '/emagrecimento': '2026-12-08',
  '/performance': '2026-12-08',
  '/nutricionista-online-em-rio-de-janeiro': '2026-12-09',
  '/nutricionista-online-em-niteroi': '2026-12-09',
  '/nutricionista-online-em-duque-de-caxias': '2026-12-09',
  '/nutricionista-online-em-belo-horizonte': '2026-12-10',
  '/nutricionista-online-em-uberlandia': '2026-12-10',
  '/nutricionista-online-em-contagem': '2026-12-10',
  '/nutricionista-online-em-vitoria': '2026-12-11',
  '/nutricionista-online-em-vila-velha': '2026-12-11',
  '/nutricionista-online-em-serra': '2026-12-11',
  '/nutricionista-online-em-salvador': '2026-12-12',
  '/nutricionista-online-em-feira-de-santana': '2026-12-12',
  '/nutricionista-online-em-vitoria-da-conquista': '2026-12-12',
  '/nutricionista-online-em-recife': '2026-12-13',
  '/nutricionista-online-em-jaboatao-dos-guararapes': '2026-12-13',
  '/nutricionista-online-em-olinda': '2026-12-13',
  '/nutricionista-online-em-fortaleza': '2026-12-14',
  '/nutricionista-online-em-caucaia': '2026-12-14',
  '/nutricionista-online-em-juazeiro-do-norte': '2026-12-14',
  '/nutricionista-online-em-natal': '2026-12-15',
  '/nutricionista-online-em-mossoro': '2026-12-15',
  '/nutricionista-online-em-parnamirim': '2026-12-15',
  '/nutricionista-online-em-joao-pessoa': '2026-12-16',
  '/nutricionista-online-em-campina-grande': '2026-12-16',
  '/nutricionista-online-em-santa-rita': '2026-12-16',
  '/nutricionista-online-em-maceio': '2026-12-17',
  '/nutricionista-online-em-arapiraca': '2026-12-17',
  '/nutricionista-online-em-rio-largo': '2026-12-17',
  '/nutricionista-online-em-aracaju': '2026-12-18',
  '/nutricionista-online-em-nossa-senhora-do-socorro': '2026-12-18',
  '/nutricionista-online-em-lagarto': '2026-12-18',
  '/nutricionista-online-em-teresina': '2026-12-19',
  '/nutricionista-online-em-parnaiba': '2026-12-19',
  '/nutricionista-online-em-picos': '2026-12-19',
  '/nutricionista-online-em-sao-luis': '2026-12-20',
  '/nutricionista-online-em-imperatriz': '2026-12-20',
  '/nutricionista-online-em-sao-jose-de-ribamar': '2026-12-20',
  '/nutricionista-online-em-palmas': '2026-12-21',
  '/nutricionista-online-em-araguaina': '2026-12-21',
  '/nutricionista-online-em-gurupi': '2026-12-21',
  '/nutricionista-online-em-belem': '2026-12-22',
  '/nutricionista-online-em-ananindeua': '2026-12-22',
  '/nutricionista-online-em-santarem': '2026-12-22',
  '/nutricionista-online-em-manaus': '2026-12-23',
  '/nutricionista-online-em-parintins': '2026-12-23',
  '/nutricionista-online-em-itacoatiara': '2026-12-23',
  '/nutricionista-online-em-porto-velho': '2026-12-24',
  '/nutricionista-online-em-ji-parana': '2026-12-24',
  '/nutricionista-online-em-ariquemes': '2026-12-24',
  '/nutricionista-online-em-rio-branco': '2026-12-25',
  '/nutricionista-online-em-cruzeiro-do-sul': '2026-12-25',
  '/nutricionista-online-em-sena-madureira': '2026-12-25',
  '/nutricionista-online-em-macapa': '2026-12-26',
  '/nutricionista-online-em-santana': '2026-12-26',
  '/nutricionista-online-em-laranjal-do-jari': '2026-12-26',
};
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(route => `  <url><loc>${origin}${route}</loc>${LASTMOD[route] ? `<lastmod>${LASTMOD[route]}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync('public/sitemap.xml', sitemap);
console.log(`${routes.length} indexable routes and one noindex 404 rendered with full body content.`);

// Compatibility URLs redirect to one canonical page instead of becoming duplicate content.
const aliases: Record<string, string> = { '/resultados': '/evolucao', '/artigos': '/conteudos', '/blog': '/conteudos', '/e-book': '/ebooks', '/ebook': '/ebooks', '/nutricionista-em-vila-fanny-curitiba': '/nutricionista-em-fanny-curitiba' };
for (const info of Object.values(NEIGHBORHOODS_DATA)) {
  const canonicalPath = new URL(info.canonicalUrl).pathname;
  aliases[info.altUrl] = canonicalPath;
  const legacy = `/nutricionista-em-${info.slug}-curitiba`;
  if (legacy !== canonicalPath) aliases[legacy] = canonicalPath;
}
for (const [alias, canonicalPath] of Object.entries(aliases)) {
  if (alias === canonicalPath) continue;
  const target = path.join(dist, alias.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url=${canonicalPath}"><link rel="canonical" href="${origin}${canonicalPath}"><title>Página atualizada | Junior Coelho</title></head><body><p>Esta página está em <a href="${canonicalPath}">seu endereço oficial</a>.</p></body></html>`);
}
fs.writeFileSync(path.join(dist, '_redirects'), `${Object.entries(aliases).map(([from, to]) => `${from} ${to} 301`).join('\n')}\n/* /404.html 404\n`);
