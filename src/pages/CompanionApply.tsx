import { useState } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav';

export default function CompanionApply() {
  const [step, setStep] = useState<'credentials' | 'dossier' | 'filed'>('credentials');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState('');
  const [about, setAbout] = useState('');
  const [boundaries, setBoundaries] = useState('');
  const [portrait, setPortrait] = useState<File | null>(null);
  const [likeness, setLikeness] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [terms, setTerms] = useState(false);

  const hasContact = (text: string) => /phone|number|\d{7,}|@|whatsapp|telegram|instagram|contact/i.test(text);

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
    if (!portrait) {
      setError('A lookbook portrait is required. One public photograph for the book.');
      return;
    }
    if (!likeness) {
      setError('A private vault likeness with the desk word is required. Separate from the lookbook photo.');
      return;
    }
    if (!age || Number(age) < 18) {
      setError('You must be eighteen or older.');
      return;
    }
    if (!about || !boundaries) {
      setError('About and boundaries are required.');
      return;
    }
    if (hasContact(about) || hasContact(boundaries)) {
      setError('About and boundaries may not contain phone numbers or contact strings.');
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
          <p className="mt-3 text-sm leading-relaxed text-muted">Nothing fully proceeds without the desk. The Steward will review. On admit, your plate may appear. Your private likeness stays with the desk.</p>
        </main>
      </>
    );
  }

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-md px-4 py-8">
        <p className="text-xs tracking-[0.28em] text-muted uppercase">Companion · women</p>
        <h1 className="mt-2 font-display text-3xl tracking-tight">I am a portrait. They cannot reach me.</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">One photograph for the lookbook, and a private likeness with a desk word for the Steward.</p>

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
              <label className="text-xs font-medium tracking-wide text-muted">Age</label>
              <input type="number" min="18" required value={age} onChange={e => setAge(e.target.value)} className="mt-1 flex h-11 w-full rounded-md bg-raised px-3 text-sm text-fg shadow-[var(--shadow-border)] outline-none" />
            </div>
            <div>
              <label className="text-xs font-medium tracking-wide text-muted">About</label>
              <textarea required value={about} onChange={e => setAbout(e.target.value)} rows={2} className="mt-1 w-full rounded-md bg-raised px-3 py-2 text-sm text-fg shadow-[var(--shadow-border)] outline-none" placeholder="Short line. No contact." />
            </div>
            <div>
              <label className="text-xs font-medium tracking-wide text-muted">Boundaries</label>
              <textarea required value={boundaries} onChange={e => setBoundaries(e.target.value)} rows={2} className="mt-1 w-full rounded-md bg-raised px-3 py-2 text-sm text-fg shadow-[var(--shadow-border)] outline-none" placeholder="No contact strings." />
            </div>
            <div>
              <label className="text-xs font-medium tracking-wide text-muted">Lookbook portrait</label>
              <p className="mt-1 text-xs text-muted">One public photograph for the book. Separate from the private likeness.</p>
              <input type="file" accept="image/*" onChange={e => setPortrait(e.target.files?.[0] || null)} className="mt-2 text-sm" />
            </div>
            <div>
              <label className="text-xs font-medium tracking-wide text-muted">Private vault likeness + desk word</label>
              <p className="mt-1 text-xs text-muted">Photograph yourself with the desk word. Identity-true: no makeup, no filter, no wig, no lens. For the Steward only. Never published.</p>
              <input type="file" accept="image/*" onChange={e => setLikeness(e.target.files?.[0] || null)} className="mt-2 text-sm" />
            </div>
            <div className="flex items-start gap-2">
              <input type="checkbox" id="terms" checked={terms} onChange={e => setTerms(e.target.checked)} className="mt-1" />
              <label htmlFor="terms" className="text-xs text-muted">I accept the terms of admission. Filing is at seal. Nothing proceeds without the desk.</label>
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
