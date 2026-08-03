import { Suspense } from 'react';
import { Language } from '@/shared/config/i18n/config';
import { getDictionary } from '@/shared/config/i18n/get-dictionary';
import { EmailVerificationGate } from './ui/EmailVerificationGate';

type VerifyEmailPageProps = {
  params: Promise<{ lang: Language }>;
};

export default async function VerifyEmailPage({
  params,
}: VerifyEmailPageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <Suspense
      fallback={
        <main className="mx-auto flex min-h-[60vh] max-w-5xl items-center justify-center px-4 py-10">
          <div className="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-semibold uppercase text-slate-500">
              {dict.forms.registration.email_verification_loading}
            </p>
          </div>
        </main>
      }
    >
      <EmailVerificationGate lang={lang} dict={dict.forms} />
    </Suspense>
  );
}
