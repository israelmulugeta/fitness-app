import { NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { differenceInDays } from 'date-fns';
import { hasSupabase, supabase } from './lib/supabase';
import { localStore } from './lib/store';
import { calculateMetrics, reminderDays } from './lib/fitness';
import AuthPage from './pages/AuthPage';
import OnboardingPage from './pages/OnboardingPage';
import DashboardPage from './pages/DashboardPage';
import LogPage from './pages/LogPage';
import HistoryPage from './pages/HistoryPage';
import SettingsPage from './pages/SettingsPage';

const card = 'rounded-2xl border border-emerald-300/20 bg-white/5 backdrop-blur-xl shadow-glow';

function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pb-20">
      <main className="mx-auto w-full max-w-5xl p-4 sm:p-6">{children}</main>
      <nav className="fixed bottom-0 left-0 right-0 border-t border-slate-700/70 bg-slate-900/95 p-2 sm:hidden">
        <div className="mx-auto grid max-w-md grid-cols-4 gap-2 text-xs">
          {['/', '/log', '/history', '/settings'].map((path, i) => (
            <NavLink key={path} to={path} className={({ isActive }) => `rounded-xl px-3 py-3 text-center ${isActive ? 'bg-emerald-500/20 text-emerald-300' : 'text-slate-300'}`}>
              {['Home', 'Log', 'History', 'Settings'][i]}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [measurements, setMeasurements] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const bootstrap = async () => {
      if (hasSupabase) {
        const { data } = await supabase.auth.getSession();
        setUser(data.session?.user ?? null);
      } else {
        setUser({ id: 'local-demo', email: 'local@demo.app' });
      }
      setProfile(await localStore.getProfile());
      setMeasurements(await localStore.getMeasurements());
      setLoading(false);
    };
    bootstrap();

    if (!hasSupabase) return;
    const { data: authListener } = supabase.auth.onAuthStateChange((_evt, session) => setUser(session?.user ?? null));
    return () => authListener.subscription.unsubscribe();
  }, []);

  const latest = measurements[0];
  const computedLatest = useMemo(() => {
    if (!latest || !profile) return null;
    return { ...latest, ...calculateMetrics({ ...latest, ...profile }) };
  }, [latest, profile]);

  const reminder = useMemo(() => {
    if (!profile) return null;
    const cadence = reminderDays(profile.target_rate_kg_per_week || 0);
    const last = latest?.date ? differenceInDays(new Date(), new Date(latest.date)) : 'Never';
    return { cadence, last };
  }, [profile, latest]);

  const saveProfile = async (next) => {
    const profileSaved = await localStore.saveProfile(next);
    setProfile(profileSaved);
  };

  const addMeasurement = async (entry) => {
    const withDate = { ...entry, id: crypto.randomUUID(), date: entry.date || new Date().toISOString().slice(0, 10) };
    await localStore.addMeasurement(withDate);
    const fresh = await localStore.getMeasurements();
    setMeasurements(fresh);
    navigate('/');
  };

  if (loading) return <div className="p-10 text-center">Loading Your-fitness-coach...</div>;
  if (!user) return <AuthPage cardClass={card} setUser={setUser} />;
  if (!profile) return <OnboardingPage cardClass={card} onSave={saveProfile} onFirstMeasurement={addMeasurement} />;

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<DashboardPage cardClass={card} profile={profile} latest={computedLatest} reminder={reminder} />} />
        <Route path="/log" element={<LogPage cardClass={card} profile={profile} onSave={addMeasurement} />} />
        <Route path="/history" element={<HistoryPage cardClass={card} profile={profile} measurements={measurements} />} />
        <Route path="/settings" element={<SettingsPage cardClass={card} profile={profile} onSave={saveProfile} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}
