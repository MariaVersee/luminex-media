import { Link } from 'react-router-dom';
import {
  FaClock,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLocationDot,
  FaPhone,
  FaTelegram,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
} from 'react-icons/fa6';
import { ROUTES } from '@/config/routes';

// ─────────────────────────────────────────────────────────────
// Данные футера. TODO: заменить на реальные контакты компании.
// Всё, что нужно поменять, собрано здесь — разметку трогать не нужно.
// ─────────────────────────────────────────────────────────────

/** Номер в двух видах: для показа людям и для ссылки (без пробелов) */
const PHONE = {
  display: '+995 555 00 00 00',
  link: '+995555000000',
};

const EMAIL = 'info@example.ge';

/** Если бизнес только онлайн — удалите address из CONTACTS ниже */
const CONTACTS = [
  {
    icon: FaPhone,
    label: PHONE.display,
    href: `tel:${PHONE.link}`,
  },
  {
    icon: FaEnvelope,
    label: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: FaLocationDot,
    label: 'თბილისი, საბურთალო',
  },
  {
    icon: FaClock,
    label: 'ორშ–პარ: 10:00 – 19:00',
  },
];

/** WhatsApp: в ссылке номер только цифрами, без «+» и пробелов */
const SOCIAL_LINKS = [
  { name: 'Instagram', icon: FaInstagram, href: 'https://instagram.com' },
  { name: 'Facebook', icon: FaFacebookF, href: 'https://facebook.com' },
  { name: 'Telegram', icon: FaTelegram, href: 'https://t.me' },
  { name: 'WhatsApp', icon: FaWhatsapp, href: `https://wa.me/${PHONE.link.replace('+', '')}` },
  { name: 'TikTok', icon: FaTiktok, href: 'https://www.tiktok.com' },
  { name: 'YouTube', icon: FaYoutube, href: 'https://www.youtube.com' },
];

const NAV_LINKS = [
  { to: ROUTES.CATALOG, label: 'კატალოგი' },
  { to: ROUTES.CALCULATOR, label: 'ფასის კალკულატორი' },
  { to: ROUTES.CONSULTATION, label: 'კონსულტაცია' },
];

/** Общий стиль текстовых ссылок: плавная смена цвета при наведении */
const linkClass = 'transition-colors duration-200 hover:text-brand-300';

/** Заголовок колонки */
function FooterHeading({ children }) {
  return <h3 className="mb-4 text-sm font-semibold text-white">{children}</h3>;
}

/**
 * Футер сайта.
 * Адаптивность: 1 колонка на телефоне → 2 на планшете (sm) → 4 на десктопе (lg).
 */
export function Footer() {
  // Год берём из даты — копирайт не придётся обновлять каждый январь
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-dark text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* 1. Бренд */}
        <div>
          <Link to={ROUTES.HOME} className="font-display text-xl font-bold text-white">
            Luminex<span className="text-brand-500">Media</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            გამჭვირვალე LED ფირები ბიზნესისთვის — აზომვა, იმპორტი, მონტაჟი და კონტენტის დამზადება.
          </p>
        </div>

        {/* 2. Навигация */}
        <nav aria-label="ფუტერის ნავიგაცია">
          <FooterHeading>ნავიგაცია</FooterHeading>
          <ul className="space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* 3. Контакты. <address> — семантический тег для контактной информации */}
        <div>
          <FooterHeading>კონტაქტი</FooterHeading>
          <address className="space-y-3 text-sm not-italic">
            {CONTACTS.map(({ icon: Icon, label, href }) => (
              <p key={label} className="flex items-center gap-3">
                <Icon className="shrink-0 text-brand-500" aria-hidden="true" />
                {href ? (
                  <a href={href} className={linkClass}>
                    {label}
                  </a>
                ) : (
                  <span>{label}</span>
                )}
              </p>
            ))}
          </address>
        </div>

        {/* 4. Соцсети */}
        <div>
          <FooterHeading>გამოგვყევით</FooterHeading>
          <ul className="flex flex-wrap gap-3">
            {SOCIAL_LINKS.map(({ name, icon: Icon, href }) => (
              <li key={name}>
                <a
                  href={href}
                  // Новая вкладка. noopener noreferrer — защита: открытая страница
                  // не получит доступ к нашей вкладке через window.opener
                  target="_blank"
                  rel="noopener noreferrer"
                  // У иконки нет текста — aria-label озвучит название соцсети
                  aria-label={name}
                  title={name}
                  className="flex size-10 items-center justify-center rounded-full bg-white/5 text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:bg-brand-500 hover:text-white"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Копирайт */}
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-sm sm:text-left">
          © {year} Luminex Media. ყველა უფლება დაცულია.
        </p>
      </div>
    </footer>
  );
}
