'use client';

import { Language } from '@/shared/config/i18n/config';
import { FormsDictionary } from '@/shared/config/i18n/dictionary';
import { EmailVerificationStatus } from './EmailVerificationStatus';
import { EmailVerificationInfo } from './EmailVerificationInfo';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

type EmailVerificationGate = {
  lang: Language;
  dict: FormsDictionary;
};

export const EmailVerificationGate = ({
  lang,
  dict,
}: EmailVerificationGate) => {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  return (
    <Suspense
      fallback={
        <main className="mx-auto flex min-h-[60vh] max-w-5xl items-center justify-center px-4 py-10">
          <div className="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-semibold uppercase text-slate-500">
              {dict.registration.email_verification_loading}
            </p>
          </div>
        </main>
      }
    >
      <main className="mx-auto min-h-[60vh] w-full max-w-5xl px-4 py-10">
        {token ? (
          <EmailVerificationStatus lang={lang} token={token} dict={dict} />
        ) : (
          <EmailVerificationInfo lang={lang} dict={dict} />
        )}
      </main>
    </Suspense>
  );
};
