import { QuoteCalculator } from '@/features/quote-calculator';

/**
 * B2B Quote Estimator — «тонкая» страница, вся логика в feature quote-calculator.
 */
export default function CalculatorPage() {
  return (
    <section>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">ფასის კალკულატორი</h1>
        <p className="mt-2 text-slate-500">
          შეიყვანეთ ვიტრინის ზომები და მიიღეთ სავარაუდო ბიუჯეტი და ენერგოდაზოგვის გათვლა
        </p>
      </header>
      <QuoteCalculator />
    </section>
  );
}
