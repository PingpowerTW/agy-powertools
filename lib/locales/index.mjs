export const LANGUAGE_LABELS = Object.freeze({
  'zh-TW': '繁體中文',
  en: 'English'
});

export const SUPPORTED_LANGUAGES = Object.freeze(Object.keys(LANGUAGE_LABELS));

export function matchLocale(raw) {
  const tag = String(raw || '').split(/[.@]/)[0].trim().replaceAll('_', '-').toLowerCase();
  if (/^zh(?:-|$)/.test(tag)) return 'zh-TW';
  return 'en';
}

export function getLocalePack() {
  return null;
}

export { getWebdavMessages } from './webdav.mjs';
