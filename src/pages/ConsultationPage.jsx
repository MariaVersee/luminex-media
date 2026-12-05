import { ConsultationForm } from '@/features/consultation-requests';

const STEPS = [
  { title: 'ზარი 24 საათში', text: 'მენეჯერი დაგიკავშირდებათ და დააზუსტებს დეტალებს.' },
  { title: 'უფასო აზომვა', text: 'ვსტუმრობთ ობიექტს და ვზომავთ ვიტრინას.' },
  { title: 'შეთავაზება', text: 'გიგზავნით ზუსტ ფასს და მონტაჟის ვადებს.' },
];

/**
 * Заявка на консультацию / замер: форма + блок «что будет дальше».
 */
export default function ConsultationPage() {
  return (
    <section>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">კონსულტაციის მოთხოვნა</h1>
        <p className="mt-2 text-slate-500">დატოვეთ განაცხადი და დაგიკავშირდებით</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <ConsultationForm />

        <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <h2 className="text-lg font-semibold text-slate-900">რა ხდება შემდეგ?</h2>
          <ol className="space-y-4">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-500 font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <p className="font-medium text-slate-900">{step.title}</p>
                  <p className="text-sm text-slate-500">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}
