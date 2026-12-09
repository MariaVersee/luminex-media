import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ImageWithFallback } from '@/components/ui';
import { ROUTES } from '@/config/routes';

const STATS = ['thin', 'transparency', 'energy', 'pitch'];

// მთავარი გვერდის პირველი ეკრანი: ფონური ფოტო + დაბნელება + LED-ბადე. ორივე თემაში მუქია
export function HeroSection() {
  const { t } = useTranslation();

  return (
    // isolate + -z-…: ფონი ტექსტის ქვეშაა, მაგრამ მთელი გვერდის ქვეშ არ მიდის
    <section className="relative isolate overflow-hidden bg-surface-dark text-white">
      <ImageWithFallback
        src="/images/hero.jpg"
        alt=""
        loading="eager" // პირველ ეკრანს მაშინვე ვტვირთავთ
        className="absolute inset-0 -z-20 size-full object-cover"
        fallback={null}
      />
      {/* დაბნელება მარცხნიდან მარჯვნივ: ტექსტი ნებისმიერ ფოტოზე იკითხება */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-surface-dark via-surface-dark/85 to-surface-dark/30" />
      <div className="led-grid absolute inset-0 -z-10 opacity-40" />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-28">
        <p className="inline-block rounded-full border border-brand-500/40 bg-brand-500/10 px-3 py-1 text-sm text-brand-300">
          {t('home.hero.badge')}
        </p>
        <h1 className="mt-6 max-w-3xl font-display text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
          {t('home.hero.title')}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300">{t('home.hero.subtitle')}</p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to={ROUTES.CALCULATOR}
            className="rounded-lg bg-brand-500 px-6 py-3 font-medium text-white shadow-[0_0_30px_rgba(6,182,212,0.45)] transition hover:bg-brand-600"
          >
            {t('home.hero.ctaCalculator')}
          </Link>
          <Link
            to={ROUTES.CONSULTATION}
            className="rounded-lg border border-white/25 px-6 py-3 font-medium text-white transition hover:bg-white/10"
          >
            {t('home.hero.ctaConsultation')}
          </Link>
        </div>

        <dl className="mt-16 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
          {STATS.map((key) => (
            <div key={key} className="border-l-2 border-brand-500/60 pl-4">
              <dd className="font-display text-xl font-bold text-brand-300 sm:text-2xl">
                {t(`home.stats.${key}Value`)}
              </dd>
              <dt className="mt-1 text-sm text-slate-400">{t(`home.stats.${key}`)}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
