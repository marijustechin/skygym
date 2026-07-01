import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { supportedLanguages, type Language } from '@/shared/config/i18n/config';
import { getLanguage } from '@/shared/config/i18n/get-language';
import { getDictionary } from '@/shared/config/i18n/get-dictionary';
import { Header } from '@/widgets/header';
import { Footer } from '@/widgets/footer';
import { ToTop } from '@/shared/ui/to-top';
import { HtmlLangUpdater } from '@/shared/ui/html-lang-updater';

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return [{ lang: 'lt' }, { lang: 'en' }, { lang: 'ru' }];
}

export async function generateMetadata({
  params,
}: LayoutProps): Promise<Metadata> {
  const { lang } = await params;
  const language = getLanguage(lang);
  const dict = await getDictionary(language);
  const locale = lang === 'lt' ? 'lt_LT' : lang === 'ru' ? 'ru_RU' : 'en_US';

  return {
    metadataBase: new URL('https://www.skygym.lt'),
    title: {
      template: `%s | ${dict.public.home_page.title}`,
      default: dict.public.home_page.title,
    },
    description: dict.public.footer.description,
    keywords: 'sporto klubas, sporto salė, treniruoklių salė, fitnesas, Vilnius, SkyGym',
    alternates: {
      languages: {
        lt: '/lt',
        en: '/en',
        ru: '/ru',
      },
    },
    openGraph: {
      locale,
      type: 'website',
      siteName: 'SkyGym',
      title: dict.public.home_page.title,
      description: dict.public.home_page.meta_description,
      url: `https://www.skygym.lt/${lang}`,
      images: [
        {
          url: '/img/home-page/pradzia-hero.webp',
          width: 1200,
          height: 630,
          alt: dict.public.home_page.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.public.home_page.title,
      description: dict.public.home_page.meta_description,
      images: ['/img/home-page/pradzia-hero.webp'],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LangLayout({ children, params }: LayoutProps) {
  const { lang } = await params;

  if (!supportedLanguages.includes(lang as Language)) {
    notFound();
  }

  const language = getLanguage(lang);
  const dict = await getDictionary(language);

  return (
    <>
      <HtmlLangUpdater />
      <Header lang={language} dict={dict.public} />
      <main className="w-full">{children}</main>
      <Footer lang={language} dict={dict.public} />
      <ToTop />
    </>
  );
}
