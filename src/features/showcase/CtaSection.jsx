import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaCalculator } from 'react-icons/fa6';
import { ROUTES } from '@/config/routes';

// საბოლოო მოწოდება: კალკულატორი ან კონსულტაცია
export function CtaSection() {
  const { t } = useTranslation();

  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-surface-dark px-6 py-14 text-center text-white sm:px-12">
      <div className="led-grid absolute inset-0 -z-10 opacity-30" />
      <div className="absolute -top-24 left-1/2 -z-10 size-72 -translate-x-1/2 rounded-full bg-brand-500/30 blur-3xl" />

      <h2 className="font-display text-2xl font-bold sm:text-4xl">{t('home.cta.title')}</h2>
      <p className="mx-auto mt-4 max-w-2xl text-slate-300">{t('home.cta.text')}</p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          to={ROUTES.CALCULATOR}
          className="flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-3 font-medium text-white hover:bg-brand-600"
        >
          <FaCalculator aria-hidden="true" />
          {t('home.cta.calculator')}
        </Link>
        <Link
          to={ROUTES.CONSULTATION}
          className="rounded-lg border border-white/25 px-6 py-3 font-medium hover:bg-white/10"
        >
          {t('home.cta.consultation')}
        </Link>
      </div>
    </section>
  );
}
