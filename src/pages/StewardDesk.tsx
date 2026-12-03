import { useState } from 'react';

type Section = 'pulse' | 'asks' | 'guest' | 'wires' | 'vault' | 'dossier' | 'reports' | 'salon' | 'money';

const mockAsks = [
  { id: 1, patron: 'cipher-a', type: 'year', plate: 'veil-7', status: 'incoming' },
  { id: 2, patron: 'cipher-b', type: 'guest', desire: 'quiet evening', status: 'incoming' },
];

const mockReports = [
  { id: 1, reporter: 'cipher-a', reason: 'conduct', target: 'veil-7' },
];

export default function StewardDesk() {
  const [section, setSection] = useState<Section>('pulse');
  const [moneyMarked, setMoneyMarked] = useState(false);
  const [namedPlate, setNamedPlate] = useState('');

  const nav = (
    <nav className="border-b border-white/10 bg-bg/80">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-4 px-4 py-3 text-xs tracking-[0.2em] uppercase text-muted">
        <button onClick={() => setSection('pulse')} className={section === 'pulse' ? 'text-fg' : ''}>Pulse</button>
        <button onClick={() => setSection('asks')} className={section === 'asks' ? 'text-fg' : ''}>Asks <span className="text-accent">2</span></button>
        <button onClick={() => setSection('guest')} className={section === 'guest' ? 'text-fg' : ''}>Guest</button>
        <button onClick={() => setSection('wires')} className={section === 'wires' ? 'text-fg' : ''}>Wires</button>
        <button onClick={() => setSection('vault')} className={section === 'vault' ? 'text-fg' : ''}>Vault</button>
        <button onClick={() => setSection('dossier')} className={section === 'dossier' ? 'text-fg' : ''}>Dossier</button>
        <button onClick={() => setSection('reports')} className={section === 'reports' ? 'text-fg' : ''}>Reports <span className="text-accent">1</span></button>
        <button onClick={() => setSection('salon')} className={section === 'salon' ? 'text-fg' : ''}>Salon</button>
        <button onClick={() => setSection('money')} className={section === 'money' ? 'text-fg' : ''}>Money</button>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-bg">
      {nav}
      <main className="mx-auto max-w-4xl px-4 py-8">
        {section === 'pulse' && (
          <div>
            <p className="text-xs tracking-[0.28em] text-muted uppercase">House pulse</p>
            <h1 className="mt-2 font-display text-3xl">One mediator. No algorithm.</h1>
            <p className="mt-3 text-sm text-muted">Every decision goes through the desk.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-surface p-4">Asks <span className="text-accent">2</span></div>
              <div className="rounded-xl bg-surface p-4">Filings <span className="text-accent">1</span></div>
              <div className="rounded-xl bg-surface p-4">Reports <span className="text-accent">1</span></div>
            </div>
          </div>
        )}

        {section === 'asks' && (
          <div>
            <h2 className="font-display text-2xl">Asks queue</h2>
            <p className="mt-2 text-sm text-muted">Steward carries at most three live asks for one patron.</p>
            <ul className="mt-4 space-y-3">
              {mockAsks.map(a => (
                <li key={a.id} className="rounded-xl bg-surface p-4">
                  <p className="text-sm">{a.type === 'year' ? `Year ask · ${a.plate}` : `Guest ask · ${a.desire}`}</p>
                  <p className="text-xs text-muted">Patron {a.patron}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {section === 'guest' && (
          <div>
            <h2 className="font-display text-2xl">Guest path</h2>
            <p className="mt-2 text-sm text-muted">A guest never opens the lookbook like a year patron does. He writes what he wants, and the Steward names the portrait or declines.</p>
            <div className="mt-4">
              <label className="text-xs text-muted">Name a plate</label>
              <input value={namedPlate} onChange={e => setNamedPlate(e.target.value)} placeholder="veil-7" className="mt-1 flex h-11 w-full rounded-md bg-raised px-3 text-sm" />
              <button className="mt-3 bg-accent text-accent-fg h-11 rounded-md px-4 text-sm">Name portrait</button>
              <button className="ml-2 bg-transparent text-fg shadow-[var(--shadow-border)] h-11 rounded-md px-4 text-sm">Decline</button>
            </div>
          </div>
        )}

        {section === 'wires' && (
          <div>
            <h2 className="font-display text-2xl">Wires</h2>
            <p className="mt-2 text-sm text-muted">Desk chat to confirm availability and arrange. Seen only for messages the Steward sent.</p>
            <div className="mt-4 rounded-xl bg-surface p-4">
              <p className="text-sm">Wire with cipher-a · veil-7</p>
              <p className="mt-2 text-xs text-muted">Marks: met / parted — both sides.</p>
            </div>
          </div>
        )}

        {section === 'vault' && (
          <div>
            <h2 className="font-display text-2xl">Vault</h2>
            <p className="mt-2 text-sm text-muted">Private likeness + desk word. Zoom to read the word. Used for identity and restore. Desk only.</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs tracking-wide text-muted uppercase">Patron test · vault</p>
                <div className="mt-2 aspect-[2/3] overflow-hidden rounded-xl bg-raised">
                  <img src="/images/patron-vault.jpg" alt="Patron vault likeness" className="h-full w-full object-cover" />
                </div>
              </div>
              <div>
                <p className="text-xs tracking-wide text-muted uppercase">Companion test · Vespera vault</p>
                <div className="mt-2 aspect-[2/3] overflow-hidden rounded-xl bg-raised">
                  <img src="/images/companion-vault.jpg" alt="Companion vault likeness" className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        )}

        {section === 'dossier' && (
          <div>
            <h2 className="font-display text-2xl">Dossier</h2>
            <p className="mt-2 text-sm">Cipher: veil-7 · Role: Companion · Status: admitted</p>
            <div className="mt-4">
              <p className="text-xs text-muted uppercase">Private note</p>
              <textarea className="mt-1 w-full rounded-md bg-raised px-3 py-2 text-sm" rows={3} placeholder="Steward-only" />
            </div>
            <div className="mt-4 text-sm text-muted">
              <p>History: warned 2026-11-01 · frozen 2026-11-15 · restored on word match</p>
            </div>
          </div>
        )}

        {section === 'reports' && (
          <div>
            <h2 className="font-display text-2xl">Reports</h2>
            <ul className="mt-4 space-y-3">
              {mockReports.map(r => (
                <li key={r.id} className="rounded-xl bg-surface p-4">
                  <p className="text-sm">Report from {r.reporter} · {r.reason}</p>
                  <div className="mt-3 flex gap-2">
                    <button className="text-xs underline">Warn</button>
                    <button className="text-xs underline">Freeze</button>
                    <button className="text-xs underline">Exile</button>
                    <button className="text-xs underline">Dismiss</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {section === 'salon' && (
          <div>
            <h2 className="font-display text-2xl">Salon</h2>
            <p className="mt-2 text-sm text-muted">Steward calls salon from the desk. Salon lookbook stays the red salon book style. House-year benefits apply as already built.</p>
            <button className="mt-4 bg-accent text-accent-fg h-11 rounded-md px-4 text-sm">Call salon</button>
          </div>
        )}

        {section === 'money' && (
          <div>
            <h2 className="font-display text-2xl">Money mark</h2>
            <p className="mt-2 text-sm text-muted">Filing at seal. Year at admit. Mark money before an extra or guest ask opens the wire.</p>
            <button onClick={() => setMoneyMarked(true)} className="mt-4 bg-accent text-accent-fg h-11 rounded-md px-4 text-sm">
              {moneyMarked ? 'Marked' : 'Mark money'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
