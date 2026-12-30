import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const config = JSON.parse(readFileSync('app/siteConfig.json', 'utf8'));
const sitemap = readFileSync('out/sitemap.xml', 'utf8');
const llms = readFileSync('out/llms.txt', 'utf8');
const origin = 'https://jamesfoote.org';
const indexPath = 'out/publications/index.html';

function schema(html) {
  return JSON.parse(html.match(/<script type="application\/ld\+json">([^]*?)<\/script>/)[1]);
}

if (!config.showPublications) {
  assert(!existsSync(indexPath), 'Hidden publications must not be exported');
  assert(!sitemap.includes(origin + '/publications/'));
  assert(!llms.includes(origin + '/publications/'));
  console.log('Hidden publications omitted.');
} else {
  const index = readFileSync(indexPath, 'utf8');
  const items = schema(index).mainEntity.itemListElement;
  for (const { item } of items) {
    const route = new URL(item.url).pathname;
    assert(sitemap.includes(item.url));
    assert(llms.includes(item.url));
    const html = readFileSync(join('out', route, 'index.html'), 'utf8');
    const article = schema(html);
    assert.equal(article['@id'], item['@id']);
    assert.equal(article.name, item.name);
    assert(html.includes(`rel="canonical" href="${item.url}"`));
    for (const name of ['citation_title', 'citation_author', 'citation_publication_date', 'citation_pdf_url']) {
      assert(html.includes(`name="${name}"`), `Missing ${name} on ${route}`);
    }
    const pdf = new URL(article.encoding.contentUrl).pathname;
    assert(existsSync(join('out', pdf)), `Missing PDF for ${route}`);
    assert(html.includes(`href="${pdf}"`));
    assert(index.includes(`href="${pdf}"`), `Publication index must keep the original direct PDF link: ${pdf}`);
    const body = html.replace(/<script\b[^]*?<\/script>/gi, '').replace(/<style\b[^]*?<\/style>/gi, '');
    assert(body.includes(article.abstract), `Full abstract must be visible without JavaScript: ${route}`);
    assert(!html.includes('name="robots" content="noindex'));
    console.log(`Publication export verified: ${route}`);
  }
}
