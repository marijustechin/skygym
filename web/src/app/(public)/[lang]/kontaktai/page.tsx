import { getDictionary } from '@/shared/config/i18n/get-dictionary';
import type { Language } from '@/shared/config/i18n/config';
import type { Metadata } from 'next';
import { ContactForm } from '@/features/contact';
import { InfoCard } from '@/shared/ui/info-card';
import { Clock, FileClock, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import norfa from '../../../../../public/img/contact-page/sporto-klubas-skygym-ateities-norfa.webp';
import facebook from '../../../../../public/assets/icons/facebook-svgrepo-com.svg';
import instagram from '../../../../../public/assets/icons/instagram-svgrepo-com.svg';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang as Language);
  const t = dict.public.contacts_page;
  const locale = lang === 'lt' ? 'lt_LT' : lang === 'ru' ? 'ru_RU' : 'en_US';

  return {
    title: t.title,
    description: t.meta_description,
    keywords: t.keywords,
    alternates: {
      canonical: t.canonical,
    },
    openGraph: {
      locale,
      type: 'website',
      siteName: 'SkyGym',
      title: t.title,
      description: t.meta_description,
      url: `https://www.skygym.lt/${lang}/kontaktai`,
    },
    twitter: {
      card: 'summary_large_image',
      title: t.title,
      description: t.meta_description,
    },
  };
}

export default async function Contacts({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Language);
  const t = dict.public.contacts_page;
  const cards = dict.public.common;

  const infoCards = [
    {
      title: cards.address_title,
      icon: <MapPin />,
      lines: [{ text: cards.address, important: false }],
    },
    {
      title: cards.contacts_title,
      icon: <Phone />,
      lines: [
        {
          text: cards.phone,
          href: `tel:${cards.phone.replace(/\s/g, '')}`,
          important: true,
        },
        { text: cards.email, href: `mailto:${cards.email}`, important: false },
      ],
    },
    {
      title: cards.gym_hours_title,
      icon: <Clock />,
      lines: [
        { text: cards.gym_hours_weekdays, important: false },
        { text: cards.gym_hours_weekends, important: true },
      ],
    },
    {
      title: cards.admin_hours_title,
      icon: <FileClock />,
      lines: [
        { text: cards.admin_hours_weekdays, important: false },
        { text: cards.admin_hours_weekends, important: true },
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-2">
      <section className="flex flex-col items-center">
        <h1 className="relative uppercase pt-8 mb-4">
          {t.title}
          <span className="absolute -bottom-2 left-1/2 h-1 w-16 -translate-x-1/2 rounded-full bg-red-600" />
        </h1>
        <p className="text-center max-w-md text-slate-600">{t.subTitle}</p>
      </section>

      <section className="grid lg:grid-cols-2 gap-16 mt-12 mb-10">
        <div className="space-y-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            {cards.contacts_title}
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {infoCards.map((card) => (
              <InfoCard key={card.title} card={card} />
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            <Link
              href={'https://www.facebook.com/sportas.skygym/'}
              target="_blank"
              className="font-semibold text-red-600 flex justify-center"
            >
              <Image
                src={facebook}
                alt="SkyGym Facebook"
                className="h-16 w-auto"
              />
            </Link>
            <Link
              href={'https://www.instagram.com/skygym.lt/'}
              className="font-semibold text-red-600 flex justify-center"
            >
              <Image
                src={instagram}
                alt="SkyGym Instagram"
                className="w-auto h-16"
              />
            </Link>
          </div>
        </div>
        <ContactForm langStrings={dict.forms} />
      </section>

      <section className="mb-10">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
          {t.mapTitle}
        </h2>
        <div className="rounded-2xl overflow-hidden border border-slate-700 shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2841.126468272389!2d25.264435237500493!3d54.737062231032965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46dd9117df54eb6b%3A0x3bb207b5146fdcbb!2sAteities%20g.%2010%2C%20Vilnius%2C%2008345%20Vilniaus%20m.%20sav.!5e0!3m2!1slt!2slt!4v1777699021541!5m2!1slt!2slt"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <div className="p-8">
          <p className="font-semibold">{t.photoTitle}</p>
          <Image
            src={norfa}
            alt="Sporto klubas SkyGym - Ateities Norfa"
            className="w-full h-auto p-1 rounded-lg border border-slate-600"
          />
        </div>
      </section>
    </div>
  );
}
