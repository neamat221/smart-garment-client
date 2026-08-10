export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm text-[var(--muted)] md:flex-row">
        <p className="font-display tracking-tight">SMART GARMENT — AI Quality Checker</p>
        <p>Woven inspection, thread by thread. &copy; {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
