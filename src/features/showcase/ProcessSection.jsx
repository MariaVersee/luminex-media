import { useTranslation } from 'react-i18next';
import {
  FaCloud,
  FaCube,
  FaPlaneArrival,
  FaRulerCombined,
  FaScrewdriverWrench,
} from 'react-icons/fa6';

const ICONS = [FaRulerCombined, FaPlaneArrival, FaScrewdriverWrench, FaCloud, FaCube];

// „როგორ ვმუშაობთ“: 5 ნაბიჯი აზომვიდან კონტენტამდე. <ol> - რადგან თანმიმდევრობა მნიშვნელოვანია
export function ProcessSection() {
  const { t } = useTranslation();
  const steps = t('home.process', { returnObjects: true });

  return (
    <section>
      <h2 className="font-display text-2xl font-bold text-fg sm:text-3xl">
        {t('home.processTitle')}
      </h2>
      <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((step, index) => {
          const Icon = ICONS[index];
          return (
            <li key={step.title} className="relative rounded-2xl bg-surface-muted p-5">
              <span className="font-display text-3xl font-bold text-brand-500/30">
                {String(index + 1).padStart(2, '0')}
              </span>
              <Icon className="absolute top-5 right-5 text-xl text-brand-500" aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-fg">{step.title}</h3>
              <p className="mt-1 text-sm text-muted">{step.text}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
