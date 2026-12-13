import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { documents } from '../src/data/documents.js';
import { hasContent } from '../src/i18n/content.js';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
export const resources = {
  pl: { ui: read('../src/locales/pl/ui.json'), content: read('../src/content/pl.json') },
  en: { ui: read('../src/locales/en/ui.json'), content: read('../src/content/en.json') },
};
export function translationReport() {
  const missing = { ui: [], content: [], documents: [] };
  const errors = [];
  const allowedTags = new Set(['p', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'strong', 'em']);
  const validBlock = node => typeof node === 'string' || (node && allowedTags.has(node.type) && Array.isArray(node.children) && node.children.every(validBlock));
  for (const namespace of ['ui', 'content']) {
    for (const [key, source] of Object.entries(resources.pl[namespace])) {
      const target = resources.en[namespace][key];
      if (!(key in resources.en[namespace])) errors.push(`Undeclared EN entry: ${namespace}.${key} (use null for pending)`);
      if (hasContent(source) && !hasContent(target)) missing[namespace].push(key);
      if (hasContent(target) && (Array.isArray(source) !== Array.isArray(target) || typeof source !== typeof target)) errors.push(`Wrong translation type: ${namespace}.${key}`);
      if (key.endsWith('.body')) {
        for (const [language, blocks] of [['pl', source], ['en', target]]) if (hasContent(blocks) && (!Array.isArray(blocks) || !blocks.every(validBlock))) errors.push(`Invalid blocks: ${language}.${key}`);
        if (hasContent(target)) {
          const anchors = blocks => blocks.flatMap(node => typeof node === 'object' ? [...(node.id ? [node.id] : []), ...anchors(node.children)] : []);
          if (JSON.stringify(anchors(source)) !== JSON.stringify(anchors(target))) errors.push(`Preserve heading anchors: ${key}`);
        }
      }
    }
    for (const key of Object.keys(resources.en[namespace])) if (!(key in resources.pl[namespace])) errors.push(`Unknown EN entry: ${namespace}.${key}`);
  }
  for (const document of Object.values(documents)) {
    if (!document.files.en) missing.documents.push(document.id);
    for (const [language, href] of Object.entries(document.files)) {
      if (href && (!href.startsWith('/') || !existsSync(new URL('../public' + href, import.meta.url)))) errors.push(`Missing local download: ${document.id}.${language}: ${href}`);
    }
  }
  return { missing, errors };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const report = translationReport();
  console.log(JSON.stringify(report, null, 2));
  console.log(`EN missing: ${report.missing.ui.length} UI, ${report.missing.content.length} content, ${report.missing.documents.length} documents. Fallback is not counted as translated.`);
  process.exitCode = report.errors.length || (process.argv.includes('--require-complete') && Object.values(report.missing).some(items => items.length)) ? 1 : 0;
}
