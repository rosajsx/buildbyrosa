import type { Lang } from '@/lib/translations'

const LOCALE: Record<Lang, string> = { pt: 'pt-BR', en: 'en' }

/** Formats a YYYY-MM-DD date without shifting it across time zones. */
export function formatDate(date: string, lang: Lang): string {
  return new Intl.DateTimeFormat(LOCALE[lang], {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date))
}
