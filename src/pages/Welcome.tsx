import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSession } from '../session';

export default function Welcome() {
  const navigate = useNavigate();
  const { role, clear } = useSession();
  const isCompanion = role === 'companion';
  const [menuOpen, setMenuOpen] = useState(false);

  const Logo = () => (
    <svg viewBox="0 0 48 48" className="size-7 text-accent" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M24 6 v36" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );

  const handleLeave = () => {
    clear();
    navigate('/login');
  };

  const enterHouse = () => {
    if (isCompanion) {
      navigate('/home');
    } else {
      navigate('/lookbook');
    }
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

      <section className="mx-auto max-w-md px-4 py-16 text-center">
        <p className="text-xs tracking-[0.32em] text-muted uppercase">The House</p>
        <h1 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
          {isCompanion ? 'You are a portrait.' : 'You may look.'}
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-muted">
          {isCompanion
            ? 'Men look. Women are seen. Desire goes to the Steward. Nobody is admitted until the desk reads the word from their likeness.'
            : 'Men look. Women are seen. Desire goes to the Steward. Nobody is admitted until the desk reads the word from their likeness.'}
        </p>
        <div className="mt-10 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={enterHouse}
            className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg"
          >
            Enter the House
          </button>
          <button
            type="button"
            onClick={() => navigate('/covenant')}
            className="rounded-full border border-white/15 px-6 py-3 text-sm"
          >
            Read the covenant
          </button>
          <button
            type="button"
            onClick={() => navigate('/membership')}
            className="rounded-full border border-white/15 px-6 py-3 text-sm"
          >
            Membership
          </button>
        </div>
      </section>

      <div className="border-t border-white/10" />

      <section className="mx-auto max-w-3xl px-4 py-12">
        <article className="mb-10">
          <p className="text-xs tracking-[0.28em] text-muted uppercase">I. Portrait</p>
          <h2 className="mt-2 font-display text-3xl">Only one side is seen.</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Companions — women — are photographed for the lookbook. Patrons — men — have no public picture. Everyone who wants a place photographs a desk word for the Steward.
          </p>
        </article>
        <article className="mb-10">
          <p className="text-xs tracking-[0.28em] text-muted uppercase">II. Ask</p>
          <h2 className="mt-2 font-display text-3xl">Desire goes to the desk.</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            A patron who likes a photograph asks the Steward about them — who they are, and how an introduction may be carried. When they meet, both mark it. When they part, both mark it.
          </p>
        </article>
        <article className="mb-10">
          <p className="text-xs tracking-[0.28em] text-muted uppercase">III. Desk</p>
          <h2 className="mt-2 font-display text-3xl">One mediator. No algorithm.</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            A guest never opens the lookbook like a year patron does. He writes what he wants, and the Steward names the portrait or declines. No ranking makes that choice. Every decision goes through the desk.
          </p>
        </article>
        <div className="mt-16 border-t border-white/10 pt-12 text-center">
          <p className="text-xs tracking-[0.32em] text-muted uppercase">The veil</p>
          <h2 className="mt-2 font-display text-3xl">Look. Do not be seen.</h2>
          <p className="mt-2 text-sm text-muted">One portrait. One desk. Desire is carried, never posted.</p>
        </div>
      </section>

      {/* Rooms side menu — patron side */}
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
                { label: 'I  The House', path: '/welcome', current: true },
                { label: 'II  Lookbook', path: '/lookbook' },
                { label: 'III  The File', path: '/home' },
                { label: 'IV  The Salon', path: '/home', accent: true },
                { label: 'V  Covenant', path: '/covenant' },
                { label: 'VI  Membership', path: '/membership' },
              ].map(item => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    if (item.path) navigate(item.path);
                  }}
                  className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm tracking-wide uppercase ${
                    item.current ? 'bg-surface text-fg' : item.accent ? 'text-amber-200/80' : 'text-muted hover:text-fg'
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
