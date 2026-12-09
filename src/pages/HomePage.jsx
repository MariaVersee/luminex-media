import { useTranslation } from 'react-i18next';
import {
  AdvantagesSection,
  CtaSection,
  HeroSection,
  ProcessSection,
  SegmentsSection,
  TransparencyDemo,
} from '@/features/showcase';

// მთავარი გვერდი: მხოლოდ სექციების თანმიმდევრობა. Hero - მთელ სიგანეზე, დანარჩენი - კონტეინერში
export default function HomePage() {
  const { t } = useTranslation();

  return (
    <>
      <HeroSection />

      <div className="mx-auto max-w-7xl space-y-24 px-4 py-20">
        <section>
          <h2 className="font-display text-2xl font-bold text-fg sm:text-3xl">
            {t('home.demo.title')}
          </h2>
          <p className="mt-2 mb-8 max-w-3xl text-muted">{t('home.demo.subtitle')}</p>
          <TransparencyDemo />
        </section>

        <AdvantagesSection />
        <SegmentsSection />
        <ProcessSection />
        <CtaSection />
      </div>
    </>
  );
}
