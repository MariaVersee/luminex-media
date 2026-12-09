import { useTranslation } from 'react-i18next';
import { FaBolt, FaCloud, FaEye, FaLayerGroup } from 'react-icons/fa6';

// ხატულები home.advantages-ის პუნქტების თანმიმდევრობით
const ICONS = [FaLayerGroup, FaEye, FaBolt, FaCloud];

export function AdvantagesSection() {
  const { t } = useTranslation();
  const items = t('home.advantages', { returnObjects: true });

  return (
    <section>
      <h2 className="font-display text-2xl font-bold text-fg sm:text-3xl">
        {t('home.advantagesTitle')}
      </h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => {
          const Icon = ICONS[index];
          return (
            <article
              key={item.title}
              className="rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-lg"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600">
                <Icon aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-fg">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
