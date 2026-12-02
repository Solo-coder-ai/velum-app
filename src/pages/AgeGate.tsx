import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function AgeGate() {
  const navigate = useNavigate();
  const [blocked, setBlocked] = useState(false);

  if (blocked) {
    return (
      <main className="house-frame bg-bg px-6">
        <div className="house-screen">
          <div className="mx-auto w-full max-w-md rounded-xl bg-surface p-6 shadow-[var(--shadow-border)] sm:p-8 text-center">
            <p className="text-xs tracking-[0.28em] text-muted uppercase">Velum</p>
            <h1 className="mt-3 font-display text-3xl leading-tight tracking-tight">This house is for adults only.</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">You must be eighteen or older to enter.</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="house-frame bg-bg px-6">
      <div className="house-screen">
        <div className="mx-auto w-full max-w-md rounded-xl bg-surface p-6 shadow-[var(--shadow-border)] sm:p-8">
          <svg viewBox="0 0 48 48" className="mb-5 size-9 text-accent" aria-hidden="true">
            <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.2"></circle>
            <path d="M24 6 v36" stroke="currentColor" strokeWidth="1.2"></path>
            <circle cx="24" cy="24" r="5" fill="none" stroke="currentColor" strokeWidth="1.2"></circle>
          </svg>
          <p className="text-xs tracking-[0.28em] text-muted uppercase">Velum</p>
          <h1 className="mt-3 font-display text-3xl leading-tight tracking-tight">Confirm you are eighteen or older.</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">This is a private house for adults. After this, you choose a door: men join as patrons, women as companions. Only companions are photographed. Nothing proceeds without the desk.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[opacity,transform,background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4 bg-accent text-accent-fg hover:opacity-90 h-11 rounded-md px-4 text-sm flex-1"
              type="button"
              onClick={() => navigate('/home')}
            >
              I am 18 or older
            </button>
            <button
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[opacity,transform,background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4 bg-transparent text-fg shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)] h-11 rounded-md px-4 text-sm flex-1"
              type="button"
              onClick={() => setBlocked(true)}
            >
              I am not
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
