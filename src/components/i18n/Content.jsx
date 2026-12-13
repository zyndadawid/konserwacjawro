import { createElement } from 'react';
import { useTranslation } from 'react-i18next';
import { resources } from '../../i18n/resources';
import { resolveContent } from '../../i18n/content';

const tags = new Set(['p', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'strong', 'em']);
function renderBlock(node, key) {
  if (typeof node === 'string') return node;
  if (!tags.has(node.type)) return null;
  return createElement(node.type, { key, id: node.id }, node.children.map(renderBlock));
}
export default function Content({ contentKey, as = 'span', blocks = false, ...props }) {
  const { t, i18n } = useTranslation();
  const result = resolveContent(resources, contentKey, i18n.resolvedLanguage);
  const value = blocks ? result.value?.map(renderBlock) : Array.isArray(result.value) ? result.value.join(', ') : result.value;
  return createElement(as, { ...props, lang: result.language, 'data-content-key': contentKey, 'data-translation': result.missing ? 'missing' : 'available' },
    result.missing && <small className="translation-marker" lang={i18n.resolvedLanguage} title={t('content.fallback')} aria-label={t('content.fallback')}>PL</small>, value);
}
