export function hasContent(value) {
  return value !== undefined && value !== null && value !== '' && (!Array.isArray(value) || value.length > 0);
}
// Check the requested resource directly, never i18next.exists() with fallback enabled.
export function resolveContent(resources, key, language) {
  const translated = resources[language]?.content?.[key];
  const source = resources.pl.content[key];
  const available = hasContent(translated);
  return {
    value: available ? translated : source,
    language: available ? language : 'pl',
    missing: language !== 'pl' && !available && hasContent(source),
  };
}
export function resolveDocument(document, language) {
  if (!document) return null;
  const translated = document.files[language];
  return { href: translated || document.files.pl, language: translated ? language : 'pl', missing: language !== 'pl' && !translated };
}
