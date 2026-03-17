import { useState } from 'react';
import MeasurementForm from '../components/MeasurementForm';

const defaultProfile = {
  gender: 'Male',
  age_years: 30,
  height_cm: 180,
  preferred_units: 'metric',
  activity_level: 'Moderately',
  target_rate_kg_per_week: 0,
};

export default function OnboardingPage({ cardClass, onSave, onFirstMeasurement }) {
  const [draft, setDraft] = useState(defaultProfile);

  const save = async (e) => {
    e.preventDefault();
    await onSave(draft);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-4 p-4">
      <section className={`${cardClass} p-5`}>
        <h2 className="text-2xl font-bold">Personal setup</h2>
        <form className="mt-4 grid gap-3 sm:grid-cols-2" onSubmit={save}>
          <select value={draft.gender} onChange={(e) => setDraft({ ...draft, gender: e.target.value })} className="rounded-xl bg-slate-900 p-3"><option>Male</option><option>Female</option></select>
          <input value={draft.age_years} onChange={(e) => setDraft({ ...draft, age_years: Number(e.target.value) })} className="rounded-xl bg-slate-900 p-3" type="number" placeholder="Age" required />
          <input value={draft.height_cm} onChange={(e) => setDraft({ ...draft, height_cm: Number(e.target.value) })} className="rounded-xl bg-slate-900 p-3" type="number" step="0.1" placeholder="Height cm" required />
          <select value={draft.preferred_units} onChange={(e) => setDraft({ ...draft, preferred_units: e.target.value })} className="rounded-xl bg-slate-900 p-3"><option value="metric">Metric</option><option value="imperial">Imperial</option></select>
          <select value={draft.activity_level} onChange={(e) => setDraft({ ...draft, activity_level: e.target.value })} className="rounded-xl bg-slate-900 p-3"><option>Sedentary</option><option>Lightly</option><option>Moderately</option><option>Very</option><option>Extra</option></select>
          <input value={draft.target_rate_kg_per_week} onChange={(e) => setDraft({ ...draft, target_rate_kg_per_week: Number(e.target.value) })} className="rounded-xl bg-slate-900 p-3" type="number" step="0.1" placeholder="Target kg/week (e.g. -0.5)" />
          <button className="sm:col-span-2 rounded-xl bg-emerald-500 py-3 font-semibold text-slate-950">Save profile</button>
        </form>
      </section>
      <section className={`${cardClass} p-5`}>
        <h3 className="text-xl font-semibold">First measurement</h3>
        <p className="mb-3 mt-1 text-sm text-slate-300">Enter your first check-in to unlock your dashboard.</p>
        <MeasurementForm profile={draft} onSubmit={onFirstMeasurement} isFirst />
      </section>
    </div>
  );
}
