import { CheckCircle2, XCircle } from 'lucide-react';

function scoreLabel(score) {
  if (score >= 90) return 'Excellent';
  if (score >= 80) return 'Good';
  if (score >= 70) return 'Average';
  return 'Poor';
}

export default function PredictionCard({ result }) {
  if (!result) return null;
  const { status, defect, confidence, qualityScore } = result;
  const isGood = status === 'good';

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-white p-6">
      <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
          Inspection result
        </span>
        <div className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${
          isGood ? 'bg-[var(--loom)]/10 text-[var(--loom)]' : 'bg-[var(--rust)]/10 text-[var(--rust)]'
        }`}>
          {isGood ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
          {isGood ? 'GOOD' : 'DEFECTIVE'}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 py-5">
        <div>
          <p className="text-xs text-[var(--muted)]">Defect type</p>
          <p className="font-display text-lg font-semibold capitalize">{defect || '—'}</p>
        </div>
        <div>
          <p className="text-xs text-[var(--muted)]">Quality score</p>
          <p className="font-display text-lg font-semibold">{qualityScore}/100 · {scoreLabel(qualityScore)}</p>
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="text-[var(--muted)]">AI confidence</span>
          <span className="font-mono font-semibold">{confidence}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--canvas)]">
          <div
            className="h-full rounded-full bg-[var(--thread)] transition-all"
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>
    </div>
  );
}
