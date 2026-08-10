import { useEffect, useState } from 'react';
import { getHistory, deleteInspection } from '../services/api';
import Loading from '../components/Loading';
import { Trash2, Eye, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function History() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await getHistory();
    setItems(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    await deleteInspection(id);
    setItems((prev) => prev.filter((i) => i._id !== id));
  };

  if (loading) return <Loading label="Loading history" />;

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--thread)]">TH-04 · Record</p>
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight">Inspection history</h1>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-[var(--line)] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--line)] bg-[var(--canvas)] text-xs uppercase tracking-wide text-[var(--muted)]">
            <tr>
              <th className="px-5 py-3">Image</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Defect</th>
              <th className="px-5 py-3">Confidence</th>
              <th className="px-5 py-3">Score</th>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr><td colSpan={7} className="px-5 py-10 text-center text-[var(--muted)]">No inspections yet — run one from the Inspection page.</td></tr>
            )}
            {items.map((row) => (
              <tr key={row._id} className="border-b border-[var(--line)] last:border-0">
                <td className="px-5 py-3 font-mono text-xs">{row.imageName}</td>
                <td className="px-5 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    row.status === 'good' ? 'bg-[var(--loom)]/10 text-[var(--loom)]' : 'bg-[var(--rust)]/10 text-[var(--rust)]'
                  }`}>
                    {row.status === 'good' ? 'Good' : 'Defective'}
                  </span>
                </td>
                <td className="px-5 py-3 capitalize">{row.defect || '—'}</td>
                <td className="px-5 py-3 font-mono">{row.confidence}%</td>
                <td className="px-5 py-3 font-mono">{row.qualityScore}</td>
                <td className="px-5 py-3 text-[var(--muted)]">{new Date(row.createdAt).toLocaleDateString()}</td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-2">
                    <Link to={`/reports?id=${row._id}`} className="rounded-md p-1.5 hover:bg-[var(--canvas)]" title="View report">
                      <Eye className="h-4 w-4" />
                    </Link>
                    <button className="rounded-md p-1.5 hover:bg-[var(--canvas)]" title="Download report">
                      <Download className="h-4 w-4" />
                    </button>
                    <button onClick={() => handleDelete(row._id)} className="rounded-md p-1.5 hover:bg-[var(--rust)]/10" title="Delete">
                      <Trash2 className="h-4 w-4 text-[var(--rust)]" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
