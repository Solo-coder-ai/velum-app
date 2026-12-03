import { useState } from 'react';
import { image as patronVault } from '../assets/patron-vault';
import { image as companionVault } from '../assets/companion-vault';

type View = 'mobile' | 'desktop';
type Section = 'meetings' | 'asks' | 'payments' | 'guests' | 'admissions' | 'captures' | 'reports' | 'pager' | 'ledger' | 'tools';

const pulseItems = [
  { label: 'PENDING', value: 0 },
  { label: 'OPEN ASKS', value: 1 },
  { label: 'GUESTS', value: 0 },
  { label: 'GUEST MEMBERS', value: 2 },
  { label: 'LIVE', value: 0 },
  { label: 'IN THE HOUSE', value: 3 },
  { label: 'PORTRAITS', value: 5 },
  { label: 'REPORTS', value: 0 },
  { label: 'CAPTURES', value: 0 },
  { label: 'PATRONS', value: 5 },
  { label: 'COMPANIONS', value: 5 },
];

const asks = [
  {
    id: '023',
    status: 'OPEN',
    names: 'Guestpatrontest1 · Favour',
    question: 'Is she available?',
    history: ['His paper. Warned 4 times. One report.', 'Her paper. Frozen before.'],
    time: 'Nov 5 at 04:19 PM',
    cipher: 'Guestpatrontest1',
    portrait: companionVault,
  },
  {
    id: '022',
    status: 'DECLINED',
    names: 'Patron test1 · Companion Test3',
    question: 'Is she available?',
    history: ['They have met'],
    time: '',
    cipher: 'Patron test1',
    portrait: patronVault,
  },
];

const sidebarItems: { key: Section; label: string; count?: number }[] = [
  { key: 'meetings', label: 'MEETINGS', count: 0 },
  { key: 'asks', label: 'ASKS', count: 1 },
  { key: 'payments', label: 'PAYMENTS', count: 1 },
  { key: 'guests', label: 'GUESTS', count: 0 },
  { key: 'admissions', label: 'ADMISSIONS', count: 0 },
  { key: 'captures', label: 'CAPTURES', count: 0 },
  { key: 'reports', label: 'REPORTS', count: 0 },
  { key: 'pager', label: 'PAGER', count: 40 },
  { key: 'ledger', label: 'LEDGER' },
  { key: 'tools', label: 'TOOLS' },
];

export default function StewardDesk() {
  const [view, setView] = useState<View>('mobile');
  const [section, setSection] = useState<Section>('asks');

  const Logo = () => (
    <svg viewBox="0 0 48 48" className="size-7 text-accent" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M24 6 v36" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );

  const PulseGrid = () => (
    <div className={`mt-6 grid gap-3 ${view === 'mobile' ? 'grid-cols-3' : 'grid-cols-2 max-w-xl'}`}>
      {pulseItems.map((item) => (
        <div key={item.label} className="rounded-2xl bg-surface p-4 shadow-[var(--shadow-border)]">
          <p className="text-[10px] tracking-wide text-muted uppercase">{item.label}</p>
          <p className="mt-1 font-display text-3xl leading-none">{item.value}</p>
        </div>
      ))}
    </div>
  );

  const AskCard = ({ ask }: { ask: typeof asks[0] }) => (
    <div className="mt-4 rounded-2xl bg-surface p-4 shadow-[var(--shadow-border)]">
      <div className="flex gap-4">
        <div className="flex flex-col items-center">
          <div className="h-24 w-16 overflow-hidden rounded-lg bg-raised">
            <img src={ask.portrait} alt="" className="h-full w-full object-cover" />
          </div>
          <div className="mt-2 flex flex-col items-center rounded-xl bg-raised px-3 py-2 text-center">
            <p className="text-[10px] tracking-wide text-muted uppercase">Vault</p>
            <button className="mt-1 rounded-md border border-white/10 bg-surface px-3 py-1 text-xs">Open</button>
          </div>
          <p className="mt-1 text-[10px] text-muted">{ask.cipher}</p>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted">Ask {ask.id}</span>
            <span className={`rounded-full px-2 py-0.5 text-[10px] uppercase ${ask.status === 'OPEN' ? 'bg-white/10 text-fg' : 'bg-amber-900/40 text-amber-200'}`}>
              {ask.status}
            </span>
          </div>
          <p className="mt-1 font-display text-xl leading-tight">{ask.names}</p>
          <p className="mt-1 text-sm text-muted">{ask.question}</p>
          <div className="mt-2 space-y-0.5 text-sm text-amber-200/80">
            {ask.history.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          {ask.time && <p className="mt-2 text-xs text-muted">{ask.time}</p>}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg text-fg">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <Logo />
          <span className="text-sm tracking-[0.2em] uppercase">Velum</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-full border border-white/15 bg-surface px-4 py-1.5 text-xs">Leave</button>
          <button className="p-1.5">
            <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      <div className={view === 'desktop' ? 'flex' : ''}>
        {/* Desktop sidebar */}
        {view === 'desktop' && (
          <aside className="w-48 shrink-0 border-r border-white/10 py-6 pl-4 pr-2">
            {sidebarItems.map((item) => (
              <button
                key={item.key}
                onClick={() => setSection(item.key)}
                className={`mb-1 flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs tracking-wide uppercase ${
                  section === item.key ? 'bg-surface text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                <span>{item.label}</span>
                {item.count !== undefined && <span>{item.count}</span>}
              </button>
            ))}
          </aside>
        )}

        <main className="flex-1 px-4 py-6">
          <p className="text-[10px] tracking-[0.3em] text-muted uppercase">
            {view === 'mobile' ? 'Mobile desk' : 'Desktop desk'}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight tracking-tight">
            They ask you. You decide.
          </h1>

          {/* Toggle */}
          <div className="mt-4 inline-flex rounded-full bg-surface p-1">
            <button
              onClick={() => setView('mobile')}
              className={`rounded-full px-4 py-1.5 text-xs tracking-wide uppercase ${view === 'mobile' ? 'bg-bg text-fg' : 'text-muted'}`}
            >
              Mobile
            </button>
            <button
              onClick={() => setView('desktop')}
              className={`rounded-full px-4 py-1.5 text-xs tracking-wide uppercase ${view === 'desktop' ? 'bg-bg text-fg' : 'text-muted'}`}
            >
              Desktop
            </button>
          </div>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
            {view === 'mobile'
              ? 'One room at a time. Tools are their own room.'
              : 'Read the desk word from the likeness. Type it. Ask her if she is available on the companion wire. Tell him on the patron wire. They never read each other.'}
          </p>

          <PulseGrid />

          {/* Asks content */}
          {section === 'asks' && (
            <div className="mt-6">
              {asks.map((ask) => (
                <AskCard key={ask.id} ask={ask} />
              ))}
            </div>
          )}

          {section !== 'asks' && (
            <div className="mt-8 text-sm text-muted">
              {section.charAt(0).toUpperCase() + section.slice(1)} room. Tools are their own room.
            </div>
          )}
        </main>
      </div>

      {/* Mobile bottom nav */}
      {view === 'mobile' && (
        <nav className="fixed bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-1 rounded-full bg-surface/90 px-2 py-2 shadow-[var(--shadow-border)] backdrop-blur-sm">
          {[
            { key: 'meetings' as Section, label: 'Meetings', count: 0 },
            { key: 'asks' as Section, label: 'Asks', count: 1 },
            { key: 'payments' as Section, label: 'Payments', count: 1 },
            { key: 'guests' as Section, label: 'Guests', count: 0 },
            { key: 'admissions' as Section, label: 'Admissions', count: 0 },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setSection(item.key)}
              className={`rounded-full px-3 py-1.5 text-xs ${section === item.key ? 'bg-bg text-fg' : 'text-muted'}`}
            >
              {item.label} {item.count}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
