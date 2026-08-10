export default function Loading({ label = 'Loading' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-full border-2 border-[var(--line)]" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[var(--thread)]" />
      </div>
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">{label}</p>
    </div>
  );
}
