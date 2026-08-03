import { RegisterForm } from '@/features/auth/register';
import { Language } from '@/shared/config/i18n/config';
import { getDictionary } from '@/shared/config/i18n/get-dictionary';
import { CheckCircle2, KeyRound } from 'lucide-react';

export default async function RegistrationPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Language);
  const t = dict.forms.registration;

  return (
    <section className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 py-10 md:grid-cols-2 md:items-start lg:gap-12">
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm md:sticky md:top-24">
        <div className="mb-6 flex size-12 items-center justify-center rounded-lg bg-red-600 text-white">
          <KeyRound aria-hidden="true" />
        </div>

        <h1 className="mb-4 mt-0 text-left text-3xl font-bold text-slate-950 lg:text-4xl">
          {t.intro_title}
        </h1>
        <p className="text-slate-600">{t.intro_text}</p>

        <div className="mt-8">
          <h2 className="text-sm font-semibold uppercase text-slate-500">
            {t.password_rules_title}
          </h2>
          <ul className="mt-4 space-y-3">
            {t.password_rules.map((rule) => (
              <li key={rule} className="flex gap-3 text-sm text-slate-700">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-red-600"
                />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="w-full">
        <RegisterForm langStrings={dict.forms} lang={lang as Language} />
      </section>
    </section>
  );
}
