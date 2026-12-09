import { useTranslation } from 'react-i18next';
import { ConsultationForm } from '@/features/consultation-requests';

// კონსულტაციის / აზომვის განაცხადი: ფორმა + ბლოკი „რა მოხდება შემდეგ“
export default function ConsultationPage() {
  const { t } = useTranslation();
  // returnObjects: თარგმანში ნაბიჯები მასივია [{ title, text }, …]
  const steps = t('consultation.steps', { returnObjects: true });

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-fg">{t('consultation.title')}</h1>
        <p className="mt-2 text-muted">{t('consultation.subtitle')}</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <ConsultationForm />

        <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <h2 className="text-lg font-semibold text-fg">{t('consultation.nextTitle')}</h2>
          <ol className="space-y-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-500 font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <p className="font-medium text-fg">{step.title}</p>
                  <p className="text-sm text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}
