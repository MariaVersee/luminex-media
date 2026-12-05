export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-dark text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-8 text-sm">
        <p className="font-semibold text-white">შპს „ლუმინექს მედია“</p>
        <p className="mt-1">თბილისი, საბურთალო</p>
        <p className="mt-4">© {year} Luminex Media</p>
      </div>
    </footer>
  );
}
