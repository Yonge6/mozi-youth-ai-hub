import type { BiText, LangMode } from '../data/i18n';

interface BilingualTextProps {
  text: BiText;
  lang: LangMode;
  inline?: boolean;
  className?: string;
}

export function pickText(text: BiText, lang: LangMode): string {
  return lang === 'en' ? text.en : text.zh;
}

export function BilingualText({
  text,
  lang,
  className = '',
}: BilingualTextProps) {
  return <span className={className}>{lang === 'en' ? text.en : text.zh}</span>;
}
