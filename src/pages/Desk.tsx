import Nav from '../components/Nav';

export default function Desk() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-md px-4 py-12">
      <svg viewBox="0 0 48 48" className="size-8 text-accent" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.2"></circle>
        <path d="M24 6 v36" stroke="currentColor" strokeWidth="1.2"></path>
        <circle cx="24" cy="24" r="5" fill="none" stroke="currentColor" strokeWidth="1.2"></circle>
      </svg>
      <p className="mt-6 text-xs tracking-[0.28em] text-muted uppercase">The desk</p>
      <h1 className="mt-2 font-display text-4xl tracking-tight">Sit.</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">This door is only for the Steward. It does not found an account, and it does not make anyone the desk.</p>
      <form className="mt-6 space-y-3">
        <div className="space-y-1.5">
          <label className="text-xs font-medium tracking-wide text-muted" htmlFor="email">Email</label>
          <input className="flex h-11 w-full rounded-md bg-raised px-3 text-sm text-fg shadow-[var(--shadow-border)] outline-none transition-[box-shadow] duration-150 placeholder:text-subtle focus-visible:shadow-[var(--shadow-border-hover)] focus-visible:ring-2 focus-visible:ring-accent/40 disabled:opacity-40" id="email" required autoComplete="email" type="email" />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium tracking-wide text-muted" htmlFor="password">Password</label>
          <input className="flex h-11 w-full rounded-md bg-raised px-3 text-sm text-fg shadow-[var(--shadow-border)] outline-none transition-[box-shadow] duration-150 placeholder:text-subtle focus-visible:shadow-[var(--shadow-border-hover)] focus-visible:ring-2 focus-visible:ring-accent/40 disabled:opacity-40" id="password" required autoComplete="current-password" type="password" />
        </div>
        <button type="button" className="text-xs text-muted">Show password</button>
        <button type="submit" className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[opacity,transform,background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] bg-accent text-accent-fg hover:opacity-90 h-11 rounded-md px-4 text-sm w-full">Enter the desk</button>
        <button type="button" className="text-xs text-muted underline">I forgot the password</button>
      </form>
    </main>
    </>
  );
}
