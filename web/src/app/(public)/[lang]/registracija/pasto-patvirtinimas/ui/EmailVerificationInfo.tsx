'use client';

import { Language } from '@/shared/config/i18n/config';
import { FormsDictionary } from '@/shared/config/i18n/dictionary';
import { Button } from '@/shared/ui/button';
import { CheckCircle2, MailCheck, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

type EmailVerificationInfoProps = {
  lang: Language;
  dict: FormsDictionary;
};

export const EmailVerificationInfo = ({
  lang,
  dict,
}: EmailVerificationInfoProps) => {
  const router = useRouter();

  const success =
    typeof window !== 'undefined' &&
    sessionStorage.getItem('registrationSuccess') === '1';

  useEffect(() => {
    if (!success) {
      router.replace(`/${lang}/registracija`);
    }
  }, [success, lang, router]);

  if (!success) return null;

  return (
    <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex size-14 items-center justify-center rounded-lg bg-red-600 text-white">
          <MailCheck aria-hidden="true" className="size-7" />
        </div>

        <p className="text-sm font-semibold uppercase text-red-600">
          {dict.api.USER_REGISTRATION_SUCCESSFUL}
        </p>
        <h1 className="mb-4 mt-3 text-left text-3xl font-bold text-slate-950 lg:text-4xl">
          {dict.registration.email_verification_info_title}
        </h1>
        <p className="max-w-2xl text-slate-600">
          {dict.registration.email_verification_info_text}
        </p>
      </div>

      <aside className="rounded-lg border border-slate-200 bg-slate-950 p-6 text-slate-50 shadow-sm sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <ShieldCheck aria-hidden="true" className="size-6 text-red-400" />
          <h2 className="text-xl font-semibold">
            {dict.registration.email_verification_steps_title}
          </h2>
        </div>

        <ul className="space-y-4">
          {dict.registration.email_verification_steps.map((step) => (
            <li key={step} className="flex gap-3 text-sm text-slate-200">
              <CheckCircle2
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-red-400"
              />
              <span>{step}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 border-t border-slate-700 pt-5 text-sm text-slate-300">
          {dict.registration.email_verification_spam_hint}
        </p>
      </aside>
    </section>
  );
};
