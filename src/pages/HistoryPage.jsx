import { calculateMetrics } from '../lib/fitness';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend, CartesianGrid } from 'recharts';

const graphWrap = 'h-64 w-full rounded-2xl bg-slate-900/60 p-3';

function MiniChart({ data, field, color, label }) {
  return (
    <div className={graphWrap}>
      <h4 className="mb-2 text-sm text-slate-300">{label}</h4>
      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data}>
          <defs><linearGradient id={`g-${field}`} x1="0" y1="0" x2="0" y2="1"><stop offset="10%" stopColor={color} stopOpacity={0.8} /><stop offset="95%" stopColor={color} stopOpacity={0.2} /></linearGradient></defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 11 }} /><YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
          <Tooltip /><Legend />
          <Line type="monotone" dataKey={field} stroke={color} fill={`url(#g-${field})`} name={label} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function HistoryPage({ cardClass, profile, measurements }) {
  const rows = measurements.map((m) => ({ ...m, ...calculateMetrics({ ...m, ...profile }) })).reverse();

  return (
    <div className="space-y-4">
      <section className={`${cardClass} overflow-auto p-5`}>
        <h2 className="mb-3 text-2xl font-bold">Measurement History</h2>
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="text-slate-400"><tr><th>Date</th><th>Weight</th><th>Body fat %</th><th>Lean mass</th><th>Waist</th><th>TDEE</th></tr></thead>
          <tbody>{[...rows].reverse().map((r) => <tr className="border-t border-slate-700" key={r.id}><td>{r.date}</td><td>{r.weight_kg.toFixed(1)}</td><td>{r.body_fat_pct ? r.body_fat_pct.toFixed(1) : '-'}</td><td>{r.lbm_kg ? r.lbm_kg.toFixed(1) : '-'}</td><td>{r.waist_cm ? r.waist_cm.toFixed(1) : '-'}</td><td>{Math.round(r.tdee)}</td></tr>)}</tbody>
        </table>
      </section>
      <div className="grid gap-4 sm:grid-cols-2">
        <MiniChart data={rows} field="weight_kg" color="#10b981" label="Weight" />
        <MiniChart data={rows} field="body_fat_pct" color="#60a5fa" label="Body Fat %" />
        <MiniChart data={rows} field="lbm_kg" color="#f59e0b" label="Lean Mass" />
        <MiniChart data={rows} field="waist_cm" color="#f472b6" label="Waist" />
      </div>
    </div>
  );
}
