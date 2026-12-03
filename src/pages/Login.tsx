import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSession } from '../session';

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { setSession } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [door, setDoor] = useState<'patron' | 'companion'>('patron');
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  // Allow direct entry from main doors via ?door=patron or ?door=companion
  useEffect(() => {
    const d = searchParams.get('door');
    if (d === 'patron' || d === 'companion') setDoor(d);
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) return;

    const testAccounts: Record<string, { password: string; role: 'patron' | 'companion' }> = {
      'patron@test.velum': { password: 'TestPatron123', role: 'patron' },
      'companion@test.velum': { password: 'TestCompanion123', role: 'companion' },
    };

    const account = testAccounts[email.toLowerCase()];
    if (account && account.password === password) {
      if (door === 'patron' && account.role === 'companion') {
        setError('These credentials belong to a companion. The patron door is closed to you.');
        return;
      }
      if (door === 'companion' && account.role === 'patron') {
        setError('These credentials belong to a patron. The companion door is closed to you.');
        return;
      }
      setSession(account.role, email);
      navigate(account.role === 'patron' ? '/lookbook' : '/home');
      return;
    }

    setError('Invalid credentials.');
  };

  const Logo = () => (
    <svg viewBox="0 0 48 48" className="size-7 text-accent" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M24 6 v36" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );

  const chooseDoor = (d: 'patron' | 'companion') => {
    setDoor(d);
    setModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-bg text-fg">
      {/* Top bar */}
      <header className="flex items-center justify-between border-b border-white/10 px-3 py-3">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => navigate(-1)} className="p-1 text-muted" aria-label="Back">
            <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <Logo />
          <span className="text-sm tracking-[0.2em] uppercase">Velum</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-accent-fg"
          >
            Request admission
          </button>
          <button type="button" className="p-1.5" aria-label="Menu">
            <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-md px-4 py-8">
        <h1 className="font-display text-4xl tracking-tight">Admission</h1>

        {/* Current door card */}
        <div
          className={`mt-6 rounded-2xl border p-5 ${
            door === 'companion'
              ? 'border-rose-900/50 bg-rose-950/30'
              : 'border-white/10 bg-surface'
          }`}
        >
          <p className="text-[10px] tracking-[0.25em] text-muted uppercase">
            {door === 'patron' ? 'Patron · Man' : 'Companion · Woman'}
          </p>
          <p className="mt-2 font-display text-2xl leading-tight">
            {door === 'patron'
              ? 'You look. You ask the desk. You never write her.'
              : 'You are a portrait. They cannot write you.'}
          </p>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="mt-3 text-sm underline text-muted"
          >
            This is the wrong door
          </button>
        </div>

        <p className="mt-6 text-sm text-muted">Enter with an existing account.</p>

        {/* Social buttons */}
        <div className="mt-4 space-y-3">
          <button type="button" className="flex h-11 w-full items-center justify-center rounded-xl border border-white/10 bg-surface text-sm">
            Continue with Google
          </button>
          <button type="button" className="flex h-11 w-full items-center justify-center rounded-xl border border-white/10 bg-surface text-sm">
            Continue with X
          </button>
        </div>

        <div className="my-5 border-t border-white/10" />

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-muted" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="mt-1 flex h-11 w-full rounded-xl bg-raised px-3 text-sm outline-none"
            />
          </div>
          <div>
            <label className="text-sm text-muted" htmlFor="password">Password</label>
            <input
              id="password"
              type={showPass ? 'text' : 'password'}
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="mt-1 flex h-11 w-full rounded-xl bg-raised px-3 text-sm outline-none"
            />
          </div>
          <label className="flex items-center gap-2 text-sm text-muted">
            <input
              type="checkbox"
              checked={showPass}
              onChange={e => setShowPass(e.target.checked)}
              className="size-4 rounded border-white/20 bg-raised"
            />
            Show password
          </label>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            type="submit"
            className="flex h-11 w-full items-center justify-center rounded-xl bg-accent text-sm font-medium text-accent-fg"
          >
            Enter
          </button>
        </form>

        <div className="mt-6 space-y-3 text-sm">
          <button type="button" onClick={() => setModalOpen(true)} className="block text-muted underline">
            Found a new account
          </button>
          <button type="button" className="block text-muted underline">
            I forgot the password
          </button>
        </div>
      </main>

      {/* Request admission modal — optional path */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center">
          <div className="relative w-full max-w-md rounded-2xl bg-surface p-5 shadow-[var(--shadow-border)]">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute right-4 top-4 text-muted"
              aria-label="Close"
            >
              <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h2 className="font-display text-2xl">Request admission</h2>
            <p className="mt-2 text-sm text-muted">
              Two doors. Choose one before you sign in. They are not the same.
            </p>

            <button
              type="button"
              onClick={() => chooseDoor('patron')}
              className="mt-4 w-full rounded-2xl border border-white/10 bg-bg/40 p-4 text-left"
            >
              <p className="text-[10px] tracking-[0.25em] text-muted uppercase">Patron · Men</p>
              <p className="mt-1 font-display text-xl leading-tight">I look. Then I ask the desk.</p>
              <p className="mt-2 text-sm text-muted">
                You are not photographed for the book. If a face stops you, you write the Steward. You never write her.
              </p>
            </button>

            <button
              type="button"
              onClick={() => chooseDoor('companion')}
              className="mt-3 w-full rounded-2xl border border-rose-900/50 bg-rose-950/30 p-4 text-left"
            >
              <p className="text-[10px] tracking-[0.25em] text-muted uppercase">Companion · Women</p>
              <p className="mt-1 font-display text-xl leading-tight">I am a portrait. They cannot reach me.</p>
              <p className="mt-2 text-sm text-muted">
                One photograph for the lookbook. Men look after the desk has read you. They ask him. They never write you.
              </p>
            </button>

            <button
              type="button"
              disabled
              className="mt-5 flex h-11 w-full items-center justify-center rounded-xl bg-accent/40 text-sm font-medium text-accent-fg opacity-60"
            >
              Enter
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
