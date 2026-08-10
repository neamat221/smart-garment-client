import { Link } from 'react-router-dom';
import { ScanLine, Zap, Gauge, History, BarChart3, ArrowRight } from 'lucide-react';

const features = [
  { icon: ScanLine, title: 'AI defect detection', desc: 'SVM + texture/color features flag holes, stains, threads and colour faults per frame.' },
  { icon: Zap, title: 'Fast inspection', desc: 'Upload to result in seconds — no manual sampling queue.' },
  { icon: Gauge, title: 'Quality score', desc: 'Every fabric gets a 0–100 score, not just a pass/fail label.' },
  { icon: History, title: 'Inspection history', desc: 'Every scan logged, searchable, and exportable.' },
  { icon: BarChart3, title: 'Factory analytics', desc: 'Defect distribution and weekly throughput at a glance.' },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="weave-bg relative overflow-hidden border-b border-[var(--line)]">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--thread)]">
            TH-01 · Automated Fabric QC
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            Smart Garment
            <span className="block text-[var(--thread)]">Quality Checker</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-[var(--muted)]">
            AI-powered garment inspection for the factory floor — colour and texture
            pattern recognition that catches defects before they leave the line.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/inspection"
              className="flex items-center gap-2 rounded-full bg-[var(--thread)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--thread-dark)]"
            >
              Start inspection <ArrowRight className="h-4 w-4" />
            </Link>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
              Upload <span className="text-[var(--line)]">→</span> Analyze <span className="text-[var(--line)]">→</span> Detect <span className="text-[var(--line)]">→</span> Report
            </div>
          </div>
        </div>

        {/* signature scan strip */}
        <div className="relative mx-auto mb-0 h-16 max-w-6xl overflow-hidden border-t border-[var(--line)] px-6">
          <div className="scanline relative h-full w-full opacity-70" />
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-2xl font-semibold tracking-tight">What it catches, what it counts</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-[var(--line)] bg-white p-6">
              <Icon className="h-6 w-6 text-[var(--thread)]" strokeWidth={1.8} />
              <h3 className="mt-4 font-display text-base font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm text-[var(--muted)]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[var(--line)] bg-[var(--thread)]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">Ready to inspect your first batch?</h2>
            <p className="mt-1.5 text-white/80">Create an account and start scanning fabric in under a minute.</p>
          </div>
          <Link
            to="/register"
            className="whitespace-nowrap rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--thread)] hover:bg-white/90"
          >
            Get started free
          </Link>
        </div>
      </section>
    </div>
  );
}
