import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import Nav from '../components/Nav';

const plates: Record<string, any> = {
  'Vespera': {
    cipher: 'Vespera',
    age: 28,
    about: 'Quiet evenings and good conversation.',
    boundaries: 'No public photos. Desk only.',
    availability: 'Weekends',
    portrait: '/images/vespera-lookbook.jpg'
  },
  'veil-7': {
    cipher: 'veil-7',
    age: 28,
    about: 'Quiet evenings. Clear boundaries.',
    boundaries: 'No same-day. Desk carries every introduction.',
    availability: 'Evenings, by desk',
    portrait: 'https://placehold.co/400x600/1c1c1c/e8e0d5?text=Veil+7'
  },
  'ink-3': {
    cipher: 'ink-3',
    age: 31,
    about: 'Words first. Presence second.',
    boundaries: 'One portrait. No capture. Ask the desk.',
    availability: 'Weekends',
    portrait: 'https://placehold.co/400x600/1c1c1c/e8e0d5?text=Ink+3'
  },
  'slate-12': {
    cipher: 'slate-12',
    age: 26,
    about: 'Stillness. No algorithm.',
    boundaries: 'They ask. I decide.',
    availability: 'By arrangement',
    portrait: 'https://placehold.co/400x600/1c1c1c/e8e0d5?text=Slate+12'
  }
};

export default function Plate() {
  const { cipher } = useParams();
  const plate = plates[cipher || ''];
  const [asked, setAsked] = useState(false);

  if (!plate) {
    return (
      <>
        <Nav />
        <main className="mx-auto max-w-md px-4 py-12 text-center">
          <p className="text-sm text-muted">Plate not found.</p>
          <Link to="/lookbook" className="mt-4 inline-block text-sm underline">Return to the book</Link>
        </main>
      </>
    );
  }

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <Link to="/lookbook" className="text-xs tracking-[0.2em] text-muted uppercase">← Lookbook</Link>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <div className="aspect-[2/3] overflow-hidden rounded-xl bg-raised shadow-[var(--shadow-border)]">
            <img src={plate.portrait} alt="" className="h-full w-full object-cover" />
          </div>
          <div>
            <p className="text-xs tracking-[0.28em] text-muted uppercase">{plate.cipher}</p>
            <h1 className="mt-2 font-display text-3xl">{plate.age}</h1>
            <p className="mt-4 text-sm leading-relaxed">{plate.about}</p>
            <div className="mt-4">
              <p className="text-xs tracking-wide text-muted uppercase">Boundaries</p>
              <p className="mt-1 text-sm">{plate.boundaries}</p>
            </div>
            {plate.availability && (
              <div className="mt-4">
                <p className="text-xs tracking-wide text-muted uppercase">Availability</p>
                <p className="mt-1 text-sm">{plate.availability}</p>
              </div>
            )}
            <div className="mt-8">
              {asked ? (
                <p className="text-sm text-muted">Ask carried to the desk. They decide.</p>
              ) : (
                <button
                  onClick={() => setAsked(true)}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[opacity,transform,background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] bg-accent text-accent-fg hover:opacity-90 h-11 rounded-md px-4 text-sm"
                >
                  Ask the desk
                </button>
              )}
              <p className="mt-3 text-xs text-muted">The ask goes to the desk. Never to her. One mediator. No algorithm.</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
