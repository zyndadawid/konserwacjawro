// English remains a preview feature until editorial publication approval.
export function allowedLanguage(value, previewEnabled) {
  return value === 'en' && previewEnabled ? 'en' : 'pl';
}
export function readPreference(storage, previewEnabled) {
  try { return allowedLanguage(storage.getItem('konserwacjawro.language'), previewEnabled); }
  catch { return 'pl'; }
}
