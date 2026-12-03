import Nav from '../components/Nav';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <Nav />
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 blotter"></div>
      <section className="relative mx-auto grid max-w-6xl gap-8 px-4 py-6 lg:grid-cols-[1fr_6rem_1fr] lg:items-center lg:gap-10 lg:py-10">
        <article className="flex max-w-md flex-col justify-center rounded-xl bg-surface/80 p-5 shadow-[var(--shadow-border)] sm:p-6 lg:bg-transparent lg:p-0 lg:shadow-none">
          <p className="text-xs tracking-[0.32em] text-muted uppercase">Patron · men</p>
          <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight sm:text-4xl">I look. Then I ask the desk.</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">This door is for men. You have no public picture. You photograph a desk word so the Steward knows you are not a ghost. If a face stops you, you write the desk — never her.</p>
          <Link to="/login?door=patron" className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[opacity,transform,background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4 bg-accent text-accent-fg hover:opacity-90 h-11 rounded-md px-4 text-sm mt-6 min-h-11 w-full sm:w-auto">I am a patron</Link>
        </article>
        <div className="my-8 flex items-center justify-center lg:my-0 lg:h-[28rem]">
          <div className="relative flex h-full w-full items-center justify-center lg:w-px">
            <div className="veil-line veil-breathe hidden h-full w-px lg:block"></div>
            <div className="h-px w-full bg-accent/40 lg:hidden"></div>
            <div className="absolute grid size-16 place-items-center rounded-full bg-bg shadow-[var(--shadow-border)]">
              <svg viewBox="0 0 48 48" className="size-8 text-accent" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.2"></circle><path d="M24 6 v36" stroke="currentColor" strokeWidth="1.2"></path><circle cx="24" cy="24" r="5" fill="none" stroke="currentColor" strokeWidth="1.2"></circle></svg>
            </div>
          </div>
        </div>
        <article className="flex max-w-md flex-col justify-center justify-self-end rounded-xl bg-surface/80 p-5 shadow-[var(--shadow-border)] sm:p-6 lg:bg-transparent lg:p-0 lg:shadow-none lg:text-right">
          <p className="text-xs tracking-[0.32em] text-muted uppercase">Companion · women</p>
          <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight sm:text-4xl">I am a portrait. They cannot reach me.</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted lg:ml-auto">This door is for women. One photograph for the lookbook, and a private likeness with a desk word for the Steward. Men look after the desk has read that word. They ask him. They never write you in the dark.</p>
          <Link to="/login?door=companion" className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[opacity,transform,background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4 bg-accent text-accent-fg hover:opacity-90 h-11 rounded-md px-4 text-sm mt-6 min-h-11 w-full sm:w-auto lg:ml-auto">I am a companion</Link>
        </article>
      </section>
      <section className="relative mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-6 md:grid-cols-3">
          <article>
            <p className="text-xs tracking-[0.28em] text-muted uppercase">I. Portrait</p>
            <h3 className="mt-2 font-display text-xl">Only one side is seen.</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">Companions — women — are photographed for the lookbook. Patrons — men — have no public picture. Everyone who wants a place photographs a desk word for the Steward.</p>
          </article>
          <article>
            <p className="text-xs tracking-[0.28em] text-muted uppercase">II. Ask</p>
            <h3 className="mt-2 font-display text-xl">Desire goes to the desk.</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">A patron who likes a photograph asks the Steward about them — who they are, and how an introduction may be carried. When they meet, both mark it. When they part, both mark it.</p>
          </article>
          <article>
            <p className="text-xs tracking-[0.28em] text-muted uppercase">III. Desk</p>
            <h3 className="mt-2 font-display text-xl">One mediator. No algorithm.</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">A guest never opens the lookbook like a year patron does. He writes what he wants, and the Steward names the portrait or declines. No ranking makes that choice. Every decision goes through the desk.</p>
          </article>
        </div>
        <div className="mt-12 text-center">
          <p className="text-xs tracking-[0.32em] text-muted uppercase">The veil</p>
          <h2 className="mt-2 font-display text-3xl">Look. Do not be seen.</h2>
          <p className="mt-2 text-sm text-muted">One portrait. One desk. Desire is carried, never posted.</p>
          <p className="mt-4 text-sm text-muted">Choose a door above to request admission.</p>
        </div>
      </section>
    </main>
    </>
  );
}