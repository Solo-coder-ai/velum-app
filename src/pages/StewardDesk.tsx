import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { house } from '../data';
import { image as patronVault } from '../assets/patron-vault';
import { image as companionVault } from '../assets/companion-vault';

type View = 'mobile' | 'desktop';
type Section = 'meetings' | 'asks' | 'payments' | 'guests' | 'admissions' | 'captures' | 'reports' | 'pager' | 'ledger' | 'tools';

export default function StewardDesk() {
  const navigate = useNavigate();
  const [view, setView] = useState<View>('mobile');
  const [section, setSection] = useState<Section>('asks');
  const [menuOpen, setMenuOpen] = useState(false);

  // Live counts from the real store. All start at 0 when the house is empty.
  const patrons = house.members.filter(m => m.role === 'patron').length;
  const companions = house.members.filter(m => m.role === 'companion').length;
  const openAsks = house.asks.filter(a => ['pending_desk', 'waiting_payment', 'open_wire', 'arranged'].includes(a.state)).length;
  const pending = house.asks.filter(a => a.state === 'pending_desk').length + house.members.filter(m => m.status === 'pending_admit').length;
  const reportsCount = house.reports.length;
  const portraits = house.portraits.length;
  const inTheHouse = house.members.filter(m => m.status === 'active').length;
  const meetingsCount = house.meetings.length;
  const paymentsCount = house.payments.filter(p => p.state === 'due' || p.state === 'paid').length;
  const admissions = house.members.filter(m => m.status === 'pending_admit').length;
  const guests = 0; // no guest entity yet; stays 0 until real guest activity arrives
  const guestMembers = 0;
  const live = openAsks;
  const captures = 0;
  const pager = 0;

  const pulseItems = [
    { label: 'PENDING', value: pending },
    { label: 'OPEN ASKS', value: openAsks },
    { label: 'GUESTS', value: guests },
    { label: 'GUEST MEMBERS', value: guestMembers },
    { label: 'LIVE', value: live },
    { label: 'IN THE HOUSE', value: inTheHouse },
    { label: 'PORTRAITS', value: portraits },
    { label: 'REPORTS', value: reportsCount },
    { label: 'CAPTURES', value: captures },
    { label: 'PATRONS', value: patrons },
    { label: 'COMPANIONS', value: companions },
  ];

  const navCounts: Record<Section, number | undefined> = {
    meetings: meetingsCount,
    asks: openAsks,
    payments: paymentsCount,
    guests: guests,
    admissions: admissions,
    captures: captures,
    reports: reportsCount,
    pager: pager,
    ledger: undefined,
    tools: undefined,
  };

  const sidebarItems: { key: Section; label: string }[] = [
    { key: 'meetings', label: 'MEETINGS' },
    { key: 'asks', label: 'ASKS' },
    { key: 'payments', label: 'PAYMENTS' },
    { key: 'guests', label: 'GUESTS' },
    { key: 'admissions', label: 'ADMISSIONS' },
    { key: 'captures', label: 'CAPTURES' },
    { key: 'reports', label: 'REPORTS' },
    { key: 'pager', label: 'PAGER' },
    { key: 'ledger', label: 'LEDGER' },
    { key: 'tools', label: 'TOOLS' },
  ];

  const Logo = () => (
    <svg viewBox="0 0 48 48" className="size-7 text-accent" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M24 6 v36" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );

  const handleLeave = () => {
    navigate('/steward');
  };

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <Logo />
          <span className="text-sm tracking-[0.2em] uppercase">Velum</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleLeave}
            className="rounded-full border border-white/15 bg-surface px-4 py-1.5 text-xs"
          >
            Leave
          </button>
          <button type="button" onClick={() => setMenuOpen(true)} className="p-1.5" aria-label="Menu">
            <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      <div className={view === 'desktop' ? 'flex' : ''}>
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
                {navCounts[item.key] !== undefined && <span>{navCounts[item.key]}</span>}
              </button>
            ))}
          </aside>
        )}

        <main className="flex-1 px-4 py-6 pb-24">
          <p className="text-[10px] tracking-[0.3em] text-muted uppercase">
            {view === 'mobile' ? 'Mobile desk' : 'Desktop desk'}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight tracking-tight">
            They ask you. You decide.
          </h1>

          <div className="mt-4 inline-flex rounded-full bg-surface p-1">
            <button
              type="button"
              onClick={() => setView('mobile')}
              className={`rounded-full px-4 py-1.5 text-xs tracking-wide uppercase ${view === 'mobile' ? 'bg-bg text-fg' : 'text-muted'}`}
            >
              Mobile
            </button>
            <button
              type="button"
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

          <div className={`mt-6 grid gap-3 ${view === 'mobile' ? 'grid-cols-3' : 'grid-cols-2 max-w-xl'}`}>
            {pulseItems.map((item) => (
              <div key={item.label} className="rounded-2xl bg-surface p-4 shadow-[var(--shadow-border)]">
                <p className="text-[10px] tracking-wide text-muted uppercase">{item.label}</p>
                <p className="mt-1 font-display text-3xl leading-none">{item.value}</p>
              </div>
            ))}
          </div>

          {section === 'asks' && (
            <div className="mt-6">
              {house.asks.length === 0 && (
                <p className="text-sm text-muted">No asks yet.</p>
              )}
              {house.asks.map((ask) => {
                const patron = house.members.find(m => m.id === ask.patronId);
                const companion = ask.companionId ? house.members.find(m => m.id === ask.companionId) : undefined;
                const vault = house.vaults.find(v => v.memberId === (companion?.id || patron?.id));
                const portrait = vault?.imageRef || (companion ? companionVault : patronVault);
                const statusLabel = ask.state === 'declined' ? 'DECLINED' : ask.state === 'open_wire' || ask.state === 'arranged' ? 'OPEN' : ask.state.toUpperCase().replace('_', ' ');
                return (
                  <div key={ask.id} className="mt-4 rounded-2xl bg-surface p-4 shadow-[var(--shadow-border)]">
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="h-24 w-16 overflow-hidden rounded-lg bg-raised">
                          <img src={portrait} alt="" className="h-full w-full object-cover" />
                        </div>
                        <div className="mt-2 flex flex-col items-center rounded-xl bg-raised px-3 py-2 text-center">
                          <p className="text-[10px] tracking-wide text-muted uppercase">Vault</p>
                          <button type="button" className="mt-1 rounded-md border border-white/10 bg-surface px-3 py-1 text-xs">Open</button>
                        </div>
                        <p className="mt-1 text-[10px] text-muted">{patron?.cipher || ask.patronId}</p>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted">Ask {ask.id}</span>
                          <span className={`rounded-full px-2 py-0.5 text-[10px] uppercase ${ask.state === 'declined' ? 'bg-amber-900/40 text-amber-200' : 'bg-white/10 text-fg'}`}>
                            {statusLabel}
                          </span>
                        </div>
                        <p className="mt-1 font-display text-xl leading-tight">
                          {patron?.cipher || 'Patron'} · {companion?.cipher || 'Companion'}
                        </p>
                        <p className="mt-1 text-sm text-muted">Is she available?</p>
                        <div className="mt-2 space-y-0.5 text-sm text-amber-200/80">
                          {house.reports.filter(r => r.fromMemberId === ask.patronId || r.targetMemberId === ask.companionId).length > 0 && (
                            <p>Paper on file.</p>
                          )}
                        </div>
                        <p className="mt-2 text-xs text-muted">{new Date(ask.createdAt).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {section !== 'asks' && (
            <div className="mt-8 text-sm text-muted">
              {section.charAt(0).toUpperCase() + section.slice(1)}. Counts stay at zero until real activity arrives.
            </div>
          )}
        </main>
      </div>

      {view === 'mobile' && (
        <nav className="fixed bottom-4 left-1/2 z-10 max-w-[calc(100%-1.5rem)] -translate-x-1/2 overflow-x-auto rounded-full bg-surface/90 px-2 py-2 shadow-[var(--shadow-border)] backdrop-blur-sm">
          <div className="flex gap-1 whitespace-nowrap">
            {([
              { key: 'meetings' as Section, label: 'Meetings' },
              { key: 'asks' as Section, label: 'Asks' },
              { key: 'payments' as Section, label: 'Payments' },
              { key: 'guests' as Section, label: 'Guests' },
              { key: 'admissions' as Section, label: 'Admissions' },
              { key: 'captures' as Section, label: 'Captures' },
              { key: 'reports' as Section, label: 'Reports' },
              { key: 'pager' as Section, label: 'Pager' },
              { key: 'ledger' as Section, label: 'Ledger' },
              { key: 'tools' as Section, label: 'Tools' },
            ]).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setSection(item.key)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs ${section === item.key ? 'bg-bg text-fg' : 'text-muted'}`}
              >
                {item.label} {navCounts[item.key] ?? 0}
              </button>
            ))}
          </div>
        </nav>
      )}
      {/* Rooms side menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50" onClick={() => setMenuOpen(false)}>
          <div className="absolute inset-0 bg-black/50" />
          <aside
            className="absolute right-0 top-0 flex h-full w-72 flex-col bg-bg p-6 shadow-[var(--shadow-border)]"
            onClick={e => e.stopPropagation()}
          >
            <p className="text-xs tracking-[0.3em] text-muted uppercase">Rooms</p>
            <nav className="mt-6 space-y-1">
              {[
                { label: 'I  The House', path: '/home' },
                { label: 'II  The Desk', path: '/desk', current: true },
                { label: 'III  The Salon', path: '/home' },
                { label: 'IV  Covenant', path: '/covenant' },
                { label: 'V  Membership', path: '/membership' },
              ].map(item => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    if (item.path) navigate(item.path);
                  }}
                  className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm tracking-wide uppercase ${
                    item.current ? 'bg-surface text-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </aside>
        </div>
      )}
    </div>
  );
}
