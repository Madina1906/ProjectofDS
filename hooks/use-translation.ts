'use client';

import { useLanguage } from '@/app/language-context';
import { getTranslation } from '@/lib/translations';

export function useTranslation() {
  const { language } = useLanguage();

  const t = (key: string): string => {
    return getTranslation(language, key);
  };

  return { t, language };
}
