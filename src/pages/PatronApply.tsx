import { useState } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav';

export default function PatronApply() {
  const [step, setStep] = useState<'credentials' | 'dossier' | 'filed'>('credentials');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [year, setYear] = useState('Look');
  const [likeness, setLikeness] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [terms, setTerms] = useState(false);

  const handleCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }
    setStep('dossier');
  };

  const handleSeal = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!likeness) {
      setError('A private desk-word likeness is required. Photograph yourself with the desk word.');
      return;
    }
    if (!terms) {
      setError('You must accept the terms of admission.');
      return;
    }
    setStep('filed');
  };

  if (step === 'filed') {
    return (
      <>
        <Nav />
        <main className="mx-auto max-w-md px-4 py-12 text-center">
          <p className="text-xs tracking-[0.28em] text-muted uppercase">Desk</p>
          <h1 className="mt-2 font-display text-3xl">Packet filed.</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">Nothing fully proceeds without the desk. The Steward will review. On admit, your year tier locks and your cipher is assigned. You have no public picture.</p>
        </main>
      </>
    );
  }

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-md px-4 py-8">
        <p className="text-xs tracking-[0.28em] text-muted uppercase">Patron · men</p>
        <h1 className="mt-2 font-display text-3xl tracking-tight">I look. Then I ask the desk.</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">You have no public picture. You photograph a desk word so the Steward knows you are not a ghost.</p>

        {step === 'credentials' && (
          <form onSubmit={handleCredentials} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-medium tracking-wide text-muted">Email</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="mt-1 flex h-11 w-full rounded-md bg-raised px-3 text-sm text-fg shadow-[var(--shadow-border)] outline-none" />
            </div>
            <div>
              <label className="text-xs font-medium tracking-wide text-muted">Password</label>
              <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="mt-1 flex h-11 w-full rounded-md bg-raised px-3 text-sm text-fg shadow-[var(--shadow-border)] outline-none" />
            </div>
            <button type="button" className="text-xs text-muted underline">I forgot the password</button>
            {error && <p className="text-sm text-red-400">{error}</p>}
            <button type="submit" className="inline-flex w-full items-center justify-center gap-2 font-medium bg-accent text-accent-fg h-11 rounded-md px-4 text-sm">Continue</button>
          </form>
        )}

        {step === 'dossier' && (
          <form onSubmit={handleSeal} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-medium tracking-wide text-muted">Year</label>
              <select value={year} onChange={e => setYear(e.target.value)} className="mt-1 flex h-11 w-full rounded-md bg-raised px-3 text-sm text-fg shadow-[var(--shadow-border)] outline-none">
                <option>Look</option>
                <option>Approach</option>
                <option>House</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium tracking-wide text-muted">Private desk-word likeness</label>
              <p className="mt-1 text-xs text-muted">Photograph yourself with the desk word in one frame. Identity-true: no makeup, no filter, no wig, no lens, no other person's features. The word must be readable.</p>
              <input type="file" accept="image/*" onChange={e => setLikeness(e.target.files?.[0] || null)} className="mt-2 text-sm" />
            </div>
            <div className="flex items-start gap-2">
              <input type="checkbox" id="terms" checked={terms} onChange={e => setTerms(e.target.checked)} className="mt-1" />
              <label htmlFor="terms" className="text-xs text-muted">I accept the terms of admission. Filing is at seal. Year locks on admit. Nothing proceeds without the desk.</label>
            </div>
            {error && <p className="text-sm text-red-400">{error}</p>}
            <button type="submit" className="inline-flex w-full items-center justify-center gap-2 font-medium bg-accent text-accent-fg h-11 rounded-md px-4 text-sm">Seal the filing</button>
          </form>
        )}

        <p className="mt-6 text-xs text-muted">Wrong door? <Link to="/home" className="underline">Return</Link></p>
      </main>
    </>
  );
}
