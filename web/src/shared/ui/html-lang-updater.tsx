'use client';

import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import { supportedLanguages } from '@/shared/config/i18n/config';

export function HtmlLangUpdater() {
  const { lang } = useParams<{ lang: string }>();

  useEffect(() => {
    if (lang && supportedLanguages.includes(lang as (typeof supportedLanguages)[number])) {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  return null;
}
