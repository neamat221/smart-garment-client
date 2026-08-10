import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { getSummary, getDefectStats, getWeeklyStats } from '../services/api';
import Loading from '../components/Loading';

const COLORS = ['#2F5D8A', '#B8452F', '#C99A44', '#3E8F6F', '#6B6F76'];

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [defects, setDefects] = useState([]);
  const [weekly, setWeekly] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [s, d, w] = await Promise.all([getSummary(), getDefectStats(), getWeeklyStats()]);
        setSummary(s.data);
        setDefects(d.data);
        setWeekly(w.data);
      } catch (err) {
        console.error('Failed to load dashboard data', err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Loading label="Loading dashboard" />;

  const cards = [
    { label: 'Total inspected', value: summary?.total ?? 0 },
    { label: 'Good fabric', value: summary?.good ?? 0 },
    { label: 'Defective', value: summary?.defective ?? 0 },
    { label: 'Avg quality', value: `${summary?.avgQuality ?? 0}%` },
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--thread)]">TH-03 · Factory analytics</p>
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight">Dashboard</h1>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-[var(--line)] bg-white p-5">
            <p className="text-xs text-[var(--muted)]">{c.label}</p>
            <p className="mt-1 font-display text-2xl font-semibold">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--line)] bg-white p-6">
          <h2 className="font-display text-base font-semibold">Defect distribution</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={defects} dataKey="value" nameKey="name" outerRadius={90}>
                  {defects.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-white p-6">
          <h2 className="font-display text-base font-semibold">Weekly inspections</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weekly}>
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#2F5D8A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
