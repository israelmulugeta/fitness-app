export default function DashboardPage({ cardClass, profile, latest, reminder }) {
  if (!latest) return <div className={`${cardClass} p-6`}>No data yet. Tap Log Now to start.</div>;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <section className={`${cardClass} p-5`}>
          <p className="text-slate-300">Your Daily Burn</p>
          <h2 className="mt-2 text-4xl font-extrabold text-emerald-300">{Math.round(latest.tdee)} kcal</h2>
          <p className="mt-1 text-sm text-slate-400">Maintenance calories based on your latest measurement.</p>
        </section>
        <section className={`${cardClass} p-5`}>
          <p className="text-slate-300">Goal Calories for {profile.target_rate_kg_per_week} kg/week</p>
          <h2 className="mt-2 text-4xl font-extrabold">{Math.round(latest.goal_calories)} kcal</h2>
          <p className="mt-1 text-sm text-emerald-300">{profile.target_rate_kg_per_week < 0 ? '↘ deficit target' : profile.target_rate_kg_per_week > 0 ? '↗ surplus target' : '→ maintenance target'}</p>
        </section>
      </div>
      <section className={`${cardClass} p-5`}>
        <h3 className="text-xl font-semibold">Time to measure again?</h3>
        <p className="mt-2 text-slate-300">Based on your {profile.target_rate_kg_per_week} kg/week goal, log every {reminder.cadence} days — last logged {reminder.last} days ago.</p>
        <a href="/log" className="mt-4 inline-flex rounded-xl bg-emerald-500 px-4 py-2 font-semibold text-slate-950">Log Now</a>
      </section>
    </div>
  );
}
