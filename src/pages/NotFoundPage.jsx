import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// 404 ნებისმიერი არარსებული მისამართისთვის. Link - გადასვლა გვერდის გადატვირთვის გარეშე
export default function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 text-center">
      <p className="font-display text-6xl font-bold text-brand-500">404</p>
      <h1 className="mt-4 text-2xl font-semibold text-fg">{t('notFound.title')}</h1>
      <Link to="/" className="mt-6 inline-block text-brand-600 hover:underline">
        {t('notFound.back')}
      </Link>
    </section>
  );
}
