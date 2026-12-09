import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaLeftRight } from 'react-icons/fa6';

// დემოს „პიქსელები“: cell - წერტილებს შორის მანძილი (px), dot - რადიუსი. დიდი Pitch → უფრო გამჭვირვალე
const PITCHES = [
  { pitch: 3.9, transparency: 70, cell: 7, dot: 2.6 },
  { pitch: 6, transparency: 80, cell: 10, dot: 3 },
  { pitch: 10, transparency: 85, cell: 16, dot: 3.6 },
];

/**
 * გამჭვირვალობის ინტერაქტიული დემო (Before / After), ბიბლიოთეკების გარეშე:
 *  1. ქვემოთ - ვიტრინა (CSS-გრადიენტი); 2. ზემოთ - LED-ბანერი, clip-path-ით მოჭრილი სლაიდერის მარჯვნივ;
 *  3. CSS-ნიღაბი წერტილებით: კონტენტი მხოლოდ „დიოდებშია“, მათ შორის ფოტო ჩანს;
 *  4. უხილავი <input type="range"> ყველაფრის თავზე - მას ამოძრავებს მომხმარებელი.
 */
export function TransparencyDemo() {
  const { t } = useTranslation();
  const [split, setSplit] = useState(50); // სლაიდერის პოზიცია, %
  const [pitchIndex, setPitchIndex] = useState(1);
  const current = PITCHES[pitchIndex];

  const ledMask = `radial-gradient(circle, #000 ${current.dot}px, transparent ${current.dot + 0.6}px)`;

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-surface-dark select-none sm:aspect-[16/8]">
        {/* 1. ვიტრინა მინის მიღმა */}
        <div className="store-scene absolute inset-0" />

        {/* 2-3. LED-ფენა: მხოლოდ სლაიდერის მარჯვნივ, „წერტილებით“ */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
          <div
            className="absolute inset-0 text-white"
            style={{
              maskImage: ledMask,
              WebkitMaskImage: ledMask, // Safari-სთვის
              maskSize: `${current.cell}px ${current.cell}px`,
              WebkitMaskSize: `${current.cell}px ${current.cell}px`,
            }}
          >
            {/* როგორც ნამდვილ ფირში: ანათებს მხოლოდ ბანერი, „შავი“ პიქსელები გამჭვირვალეა */}
            <div className="absolute inset-y-0 right-0 flex w-1/2 items-center justify-center">
              <div className="led-content flex flex-col items-center rounded-3xl px-6 py-6 text-center sm:px-12 sm:py-10">
                <span className="font-display text-5xl font-bold sm:text-8xl">−30%</span>
                <span className="mt-2 font-display text-lg font-bold tracking-wide uppercase sm:text-3xl">
                  {t('home.demo.ad')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* წარწერები */}
        <span className="absolute top-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs text-white">
          {t('home.demo.before')}
        </span>
        <span className="absolute top-3 right-3 rounded-full bg-brand-500/90 px-3 py-1 text-xs text-white">
          {t('home.demo.after')} · P{current.pitch}
        </span>

        {/* სლაიდერის ხაზი და „სახელური“ */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/80"
          style={{ left: `${split}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex size-10 -translate-1/2 items-center justify-center rounded-full bg-white text-surface-dark shadow-lg">
            <FaLeftRight aria-hidden="true" />
          </span>
        </div>

        {/* 4. უხილავი range: მუშაობს მაუსით, თითით და კლავიატურით (ისრები) */}
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          onChange={(event) => setSplit(Number(event.target.value))}
          aria-label={t('home.demo.slider')}
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {PITCHES.map((option, index) => (
          <button
            key={option.pitch}
            type="button"
            aria-pressed={index === pitchIndex}
            onClick={() => setPitchIndex(index)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              index === pitchIndex
                ? 'border-brand-500 bg-brand-500 text-white'
                : 'border-line-strong text-muted hover:border-brand-500'
            }`}
          >
            P{option.pitch}
          </button>
        ))}
        <p className="text-sm text-muted">
          {t('home.demo.pitchHint', { value: current.transparency })}
        </p>
      </div>
    </div>
  );
}
