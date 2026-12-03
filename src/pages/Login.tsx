import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Nav from '../components/Nav';
import { useSession } from '../session';

export default function Login() {
  const navigate = useNavigate();
  const { setSession } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [door, setDoor] = useState<'patron' | 'companion'>('patron');
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);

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
        setTimeout(() => navigate('/home'), 5000);
        return;
      }
      if (door === 'companion' && account.role === 'patron') {
        setError('These credentials belong to a patron. The companion door is closed to you.');
        setTimeout(() => navigate('/home'), 5000);
        return;
      }
      setSession(account.role, email);
      navigate(account.role === 'patron' ? '/lookbook' : '/home');
      return;
    }

    setError('Invalid credentials.');
  };

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-md px-4 py-12">
        <p className="text-xs tracking-[0.28em] text-muted uppercase">Login</p>
        <h1 className="mt-2 font-display text-3xl">Enter the house</h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs text-muted">Door</label>
            <select value={door} onChange={e => setDoor(e.target.value as any)} className="mt-1 flex h-11 w-full rounded-md bg-raised px-3 text-sm">
              <option value="patron">Patron</option>
              <option value="companion">Companion</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-muted">Email</label>
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="mt-1 flex h-11 w-full rounded-md bg-raised px-3 text-sm" />
          </div>
          <div>
            <label className="text-xs text-muted">Password</label>
            <input type={showPass ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)} className="mt-1 flex h-11 w-full rounded-md bg-raised px-3 text-sm" />
            <button type="button" onClick={() => setShowPass(!showPass)} className="mt-1 text-xs text-muted">Show password</button>
          </div>
          <button type="button" className="text-xs text-muted underline">I forgot the password</button>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button type="submit" className="inline-flex w-full items-center justify-center bg-accent text-accent-fg h-11 rounded-md px-4 text-sm">Enter</button>
        </form>
      </main>
    </>
  );
}
