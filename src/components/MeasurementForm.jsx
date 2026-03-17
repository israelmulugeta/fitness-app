import { useMemo, useState } from 'react';
import { calculateMetrics, toCm, toKg } from '../lib/fitness';

export default function MeasurementForm({ profile, onSubmit, isFirst = false }) {
  const [method, setMethod] = useState('mifflin_quick');
  const [form, setForm] = useState({ date: new Date().toISOString().slice(0, 10), weight: '', body_fat_pct: '', waist: '', neck: '', hip: '' });

  const metricVals = useMemo(() => {
    const isImperial = profile.preferred_units === 'imperial';
    const weight_kg = isImperial ? toKg(Number(form.weight || 0)) : Number(form.weight || 0);
    const waist_cm = isImperial ? toCm(Number(form.waist || 0)) : Number(form.waist || 0);
    const neck_cm = isImperial ? toCm(Number(form.neck || 0)) : Number(form.neck || 0);
    const hip_cm = isImperial ? toCm(Number(form.hip || 0)) : Number(form.hip || 0);
    return { weight_kg, waist_cm, neck_cm, hip_cm };
  }, [form, profile.preferred_units]);

  const preview = metricVals.weight_kg
    ? calculateMetrics({ ...metricVals, body_fat_pct: Number(form.body_fat_pct || 0), input_method: method, ...profile })
    : null;

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ ...metricVals, date: form.date, body_fat_pct: Number(form.body_fat_pct || 0), input_method: method });
      }}
    >
      <div className="grid gap-2 sm:grid-cols-3">
        {[
          ['mifflin_quick', 'Quick (no BF)'],
          ['direct_bf', 'I know my BF%'],
          ['tape_estimate', 'Estimate from tape'],
        ].map(([id, label]) => (
          <button type="button" key={id} onClick={() => setMethod(id)} className={`rounded-xl px-3 py-2 text-sm ${method === id ? 'bg-emerald-500/20 text-emerald-200' : 'bg-slate-800 text-slate-300'}`}>
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <input className="rounded-xl bg-slate-900 p-3" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
        <input className="rounded-xl bg-slate-900 p-3" placeholder={`Weight (${profile.preferred_units === 'imperial' ? 'lbs' : 'kg'})`} type="number" step="0.1" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} required />
        {method === 'direct_bf' && <input className="rounded-xl bg-slate-900 p-3" placeholder="Body fat %" type="number" step="0.1" value={form.body_fat_pct} onChange={(e) => setForm({ ...form, body_fat_pct: e.target.value })} required />}
        {method === 'tape_estimate' && (
          <>
            <input className="rounded-xl bg-slate-900 p-3" placeholder={`Waist (${profile.preferred_units === 'imperial' ? 'in' : 'cm'})`} type="number" step="0.1" value={form.waist} onChange={(e) => setForm({ ...form, waist: e.target.value })} required />
            <input className="rounded-xl bg-slate-900 p-3" placeholder={`Neck (${profile.preferred_units === 'imperial' ? 'in' : 'cm'})`} type="number" step="0.1" value={form.neck} onChange={(e) => setForm({ ...form, neck: e.target.value })} required />
            {profile.gender === 'Female' && <input className="rounded-xl bg-slate-900 p-3" placeholder={`Hip (${profile.preferred_units === 'imperial' ? 'in' : 'cm'})`} type="number" step="0.1" value={form.hip} onChange={(e) => setForm({ ...form, hip: e.target.value })} required />}
          </>
        )}
      </div>
      {preview && (
        <div className="rounded-xl bg-slate-900/70 p-3 text-sm text-slate-200">
          <p>Your Daily Burn (TDEE): <strong>{Math.round(preview.tdee)}</strong> kcal</p>
          <p>Goal Calories for {profile.target_rate_kg_per_week} kg/week: <strong>{Math.round(preview.goal_calories)}</strong> kcal</p>
        </div>
      )}
      <button className="w-full rounded-xl bg-emerald-500 py-3 font-semibold text-slate-950" type="submit">{isFirst ? 'Complete Setup' : 'Save Measurement'}</button>
    </form>
  );
}
