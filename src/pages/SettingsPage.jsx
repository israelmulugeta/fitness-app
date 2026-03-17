export default function SettingsPage({ cardClass, profile, onSave }) {
  const submit = async (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    await onSave({ ...profile, gender: f.gender.value, age_years: Number(f.age_years.value), height_cm: Number(f.height_cm.value), preferred_units: f.preferred_units.value, activity_level: f.activity_level.value, target_rate_kg_per_week: Number(f.target_rate_kg_per_week.value) });
  };

  return (
    <section className={`${cardClass} p-5`}>
      <h2 className="mb-3 text-2xl font-bold">Settings</h2>
      <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
        <select defaultValue={profile.gender} name="gender" className="rounded-xl bg-slate-900 p-3"><option>Male</option><option>Female</option></select>
        <input defaultValue={profile.age_years} name="age_years" className="rounded-xl bg-slate-900 p-3" type="number" />
        <input defaultValue={profile.height_cm} name="height_cm" className="rounded-xl bg-slate-900 p-3" type="number" step="0.1" />
        <select defaultValue={profile.preferred_units} name="preferred_units" className="rounded-xl bg-slate-900 p-3"><option value="metric">Metric</option><option value="imperial">Imperial</option></select>
        <select defaultValue={profile.activity_level} name="activity_level" className="rounded-xl bg-slate-900 p-3"><option>Sedentary</option><option>Lightly</option><option>Moderately</option><option>Very</option><option>Extra</option></select>
        <input defaultValue={profile.target_rate_kg_per_week} name="target_rate_kg_per_week" className="rounded-xl bg-slate-900 p-3" type="number" step="0.1" />
        <button className="sm:col-span-2 rounded-xl bg-emerald-500 py-3 font-semibold text-slate-950">Save settings</button>
      </form>
    </section>
  );
}
