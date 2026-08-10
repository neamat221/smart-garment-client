import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getInspection, getHistory } from '../services/api';
import Loading from '../components/Loading';

const recommendation = {
  hole: 'Stop affected batch, perform manual inspection, check sewing machine, inspect nearby garments.',
  stain: 'Send fabric for manual inspection and re-check the dyeing/finishing line.',
  thread: 'Inspect loom tension and re-check adjacent rolls from the same batch.',
  color: 'Re-check dye lot consistency against the approved swatch.',
  other: 'Flag for manual review by a senior inspector.',
};

export default function Reports() {
  const [params] = useSearchParams();
  const id = params.get('id');
  const [inspection, setInspection] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        if (id) {
          const { data } = await getInspection(id);
          setInspection(data);
        } else {
          const { data } = await getHistory();
          setInspection(data[0] || null);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <Loading label="Building report" />;
  if (!inspection) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-16 text-center text-[var(--muted)]">
        No inspection to report yet — run one from the Inspection page.
      </div>
    );
  }

  const isGood = inspection.status === 'good';

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--thread)]">TH-05 · Report</p>
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight">Inspection report</h1>

      <div className="mt-8 rounded-2xl border border-[var(--line)] bg-white p-8 font-mono text-sm leading-relaxed">
        <p className="font-display text-base font-semibold">SMART GARMENT QUALITY REPORT</p>
        <div className="my-3 border-t border-dashed border-[var(--line)]" />
        <p>Inspection ID: <span className="text-[var(--muted)]">{inspection._id}</span></p>
        <p className="mt-3">Image:</p>
        <p className="text-[var(--muted)]">{inspection.imageName}</p>
        <p className="mt-3">Result:</p>
        <p className={isGood ? 'text-[var(--loom)]' : 'text-[var(--rust)]'}>
          {isGood ? 'GOOD' : 'DEFECTIVE'}
        </p>
        <p className="mt-3">Defect:</p>
        <p className="capitalize">{inspection.defect || 'None'}</p>
        <p className="mt-3">Confidence:</p>
        <p>{inspection.confidence}%</p>
        <p className="mt-3">Quality score:</p>
        <p>{inspection.qualityScore} / 100</p>
        <p className="mt-3">Recommendation:</p>
        <p className="text-[var(--muted)]">
          {isGood ? 'No action needed — fabric passes quality standards.' : recommendation[inspection.defect] || recommendation.other}
        </p>
        <p className="mt-3">Date:</p>
        <p className="text-[var(--muted)]">{new Date(inspection.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
      </div>

      <button className="mt-6 w-full rounded-full bg-[var(--thread)] py-3 text-sm font-semibold text-white hover:bg-[var(--thread-dark)]">
        Download as PDF
      </button>
    </div>
  );
}
