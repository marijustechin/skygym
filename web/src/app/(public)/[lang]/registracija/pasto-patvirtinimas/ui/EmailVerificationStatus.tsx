'use client';

import { Language } from '@/shared/config/i18n/config';
import { FormsDictionary } from '@/shared/config/i18n/dictionary';
import { useEffect, useState } from 'react';
import { verifyEmailToken } from '../api/verifyEmailToken';
import { getApiErrorCode } from '@/shared/api/get-api-error-code';
import { getApiMessage } from '@/shared/api/get-api-message';
import { AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import Link from 'next/link';

type EmailVerificationStatusProps = {
  lang: Language;
  token: string;
  dict: FormsDictionary;
};

type VerificationStatus = 'loading' | 'success' | 'error';

export const EmailVerificationStatus = ({
  lang,
  token,
  dict,
}: EmailVerificationStatusProps) => {
  const normalizedToken = token.trim();
  const [status, setStatus] = useState<VerificationStatus>('loading');
  const [response, setResponse] = useState<string>('');

  useEffect(() => {
    let ignore = false;

    const runVerification = async () => {
      try {
        setStatus('loading');

        const res = await verifyEmailToken(normalizedToken);
        if (ignore) return;

        setResponse(getApiMessage(res.code, dict.api));
        setStatus(res.success ? 'success' : 'error');
      } catch (error) {
        let code = getApiErrorCode(error);
        if (code === 'VALIDATION_FAILED')
          code = 'EMAIL_VERIFICATION_TOKEN_INVALID';
        setResponse(getApiMessage(code, dict.api));
        setStatus('error');
      }
    };

    runVerification();

    return () => {
      ignore = true;
    };
  }, [normalizedToken, dict.api]);

  const isSuccess = status === 'success';

  return (
    <section className="mx-auto flex max-w-2xl items-center justify-center">
      <div className="w-full rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-lg bg-slate-950 text-white">
          {status === 'loading' && (
            <Loader2 aria-hidden="true" className="size-8 animate-spin" />
          )}
          {status === 'success' && (
            <CheckCircle2 aria-hidden="true" className="size-8 text-red-400" />
          )}
          {status === 'error' && (
            <AlertTriangle aria-hidden="true" className="size-8 text-red-400" />
          )}
        </div>

        <p className="text-sm font-semibold uppercase text-red-600">
          {status === 'loading'
            ? dict.registration.email_verification_loading
            : isSuccess
              ? dict.registration.email_verification_success_label
              : dict.registration.email_verification_error_label}
        </p>
        <h1 className="mb-4 mt-3 text-3xl font-bold text-slate-950 lg:text-4xl">
          {response || dict.registration.email_verification_loading_title}
        </h1>
        <p className="mx-auto max-w-md text-slate-600">
          {status === 'loading'
            ? dict.registration.email_verification_loading_text
            : isSuccess
              ? dict.registration.email_verification_success_text
              : dict.registration.email_verification_error_text}
        </p>

        {status !== 'loading' && (
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {isSuccess ? (
              <Button asChild>
                <Link href={`/${lang}/prisijungimas/`}>
                  {dict.registration.email_verification_login_button}
                </Link>
              </Button>
            ) : (
              <>
                <Button asChild>
                  <Link href={`/${lang}/registracija/`}>
                    {dict.registration.email_verification_register_button}
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-slate-300 bg-white text-slate-900 hover:bg-slate-50 hover:text-slate-950"
                >
                  <Link href={`/${lang}/prisijungimas/`}>
                    {dict.registration.email_verification_login_button}
                  </Link>
                </Button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
