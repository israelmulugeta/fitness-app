import { hasSupabase, supabase } from '../lib/supabase';

export default function AuthPage({ cardClass, setUser }) {
  const signInDemo = () => setUser({ id: 'local-demo', email: 'local@demo.app' });

  const emailSignIn = async (e) => {
    e.preventDefault();
    const email = e.currentTarget.email.value;
    const password = e.currentTarget.password.value;
    await supabase.auth.signInWithPassword({ email, password });
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-md items-center p-4">
      <div className={`${cardClass} w-full p-6`}>
        <h1 className="text-3xl font-bold">Your-fitness-coach</h1>
        <p className="mt-2 text-slate-300">Build your strongest routine with private, data-driven coaching.</p>
        {hasSupabase ? (
          <form onSubmit={emailSignIn} className="mt-6 space-y-3">
            <input name="email" className="w-full rounded-xl bg-slate-900 p-3" type="email" placeholder="Email" required />
            <input name="password" className="w-full rounded-xl bg-slate-900 p-3" type="password" placeholder="Password" required />
            <button className="w-full rounded-xl bg-emerald-500 py-3 font-semibold text-slate-950">Login</button>
          </form>
        ) : (
          <button onClick={signInDemo} className="mt-6 w-full rounded-xl bg-emerald-500 py-3 font-semibold text-slate-950">Enter Secure Local Demo</button>
        )}
      </div>
    </div>
  );
}
