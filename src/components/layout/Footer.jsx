import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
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

// ფუტერის მონაცემები. TODO: შეცვალეთ კომპანიის რეალური კონტაქტებით - მარკაპს შეხება არ სჭირდება
const PHONE = { display: '+995 555 00 00 00', link: '+995555000000' }; // ჩვენებისთვის და ბმულისთვის
const EMAIL = 'info@example.ge';

// label - ყველა ენაზე ერთნაირია; labelKey - ენის მიხედვით ითარგმნება
const CONTACTS = [
  { icon: FaPhone, label: PHONE.display, href: `tel:${PHONE.link}` },
  { icon: FaEnvelope, label: EMAIL, href: `mailto:${EMAIL}` },
  { icon: FaLocationDot, labelKey: 'footer.address' },
  { icon: FaClock, labelKey: 'footer.hours' },
];

// WhatsApp: ბმულში ნომერი მხოლოდ ციფრებით, «+»-ის გარეშე
const SOCIAL_LINKS = [
  { name: 'Instagram', icon: FaInstagram, href: 'https://instagram.com' },
  { name: 'Facebook', icon: FaFacebookF, href: 'https://facebook.com' },
  { name: 'Telegram', icon: FaTelegram, href: 'https://t.me' },
  { name: 'WhatsApp', icon: FaWhatsapp, href: `https://wa.me/${PHONE.link.replace('+', '')}` },
  { name: 'TikTok', icon: FaTiktok, href: 'https://www.tiktok.com' },
  { name: 'YouTube', icon: FaYoutube, href: 'https://www.youtube.com' },
];

const NAV_LINKS = [
  { to: ROUTES.CATALOG, labelKey: 'nav.catalog' },
  { to: ROUTES.CALCULATOR, labelKey: 'footer.calculator' },
  { to: ROUTES.CONSULTATION, labelKey: 'nav.consultation' },
];

const linkClass = 'transition-colors duration-200 hover:text-brand-300';

function FooterHeading({ children }) {
  return <h3 className="mb-4 text-sm font-semibold text-white">{children}</h3>;
}

// საიტის ფუტერი: 1 სვეტი ტელეფონზე → 2 პლანშეტზე (sm) → 4 დესკტოპზე (lg)
export function Footer() {
  const { t } = useTranslation();
  // წელი თარიღიდან - copyright-ს ყოველ იანვარს განახლება არ სჭირდება
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-dark text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* 1. ბრენდი */}
        <div>
          <Link to={ROUTES.HOME} className="font-display text-xl font-bold text-white">
            Luminex<span className="text-brand-500">Media</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">{t('footer.tagline')}</p>
        </div>

        {/* 2. ნავიგაცია */}
        <nav aria-label={t('footer.navigationLabel')}>
          <FooterHeading>{t('footer.navigation')}</FooterHeading>
          <ul className="space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
                  {t(link.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* 3. კონტაქტები. <address> - სემანტიკური ტეგი საკონტაქტო ინფორმაციისთვის */}
        <div>
          <FooterHeading>{t('footer.contact')}</FooterHeading>
          <address className="space-y-3 text-sm not-italic">
            {CONTACTS.map(({ icon: Icon, label, labelKey, href }) => (
              <p key={labelKey ?? label} className="flex items-center gap-3">
                <Icon className="shrink-0 text-brand-500" aria-hidden="true" />
                {href ? (
                  <a href={href} className={linkClass}>
                    {label}
                  </a>
                ) : (
                  <span>{labelKey ? t(labelKey) : label}</span>
                )}
              </p>
            ))}
          </address>
        </div>

        {/* 4. სოციალური ქსელები */}
        <div>
          <FooterHeading>{t('footer.follow')}</FooterHeading>
          <ul className="flex flex-wrap gap-3">
            {SOCIAL_LINKS.map(({ name, icon: Icon, href }) => (
              <li key={name}>
                <a
                  href={href}
                  // ახალი ჩანართი; noopener noreferrer - გახსნილი გვერდი ჩვენს ჩანართს ვერ მისწვდება
                  target="_blank"
                  rel="noopener noreferrer"
                  // ხატულას ტექსტი არ აქვს - aria-label ქსელის სახელს გაახმოვანებს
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

      {/* Copyright */}
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-sm sm:text-left">
          © {year} Luminex Media. {t('footer.rights')}
        </p>
      </div>
    </footer>
  );
}
