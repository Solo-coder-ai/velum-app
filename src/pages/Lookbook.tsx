import { Link } from 'react-router-dom';
import Nav from '../components/Nav';

const plates = [
  {
    cipher: 'Vespera',
    age: 28,
    about: 'Quiet evenings and good conversation.',
    boundaries: 'No public photos. Desk only.',
    availability: 'Weekends',
    portrait: '/images/vespera-lookbook.jpg'
  },
  {
    cipher: 'veil-7',
    age: 28,
    about: 'Quiet evenings. Clear boundaries.',
    boundaries: 'No same-day. Desk carries every introduction.',
    availability: 'Evenings, by desk',
    portrait: 'https://placehold.co/400x600/1c1c1c/e8e0d5?text=Veil+7'
  },
  {
    cipher: 'ink-3',
    age: 31,
    about: 'Words first. Presence second.',
    boundaries: 'One portrait. No capture. Ask the desk.',
    availability: 'Weekends',
    portrait: 'https://placehold.co/400x600/1c1c1c/e8e0d5?text=Ink+3'
  },
  {
    cipher: 'slate-12',
    age: 26,
    about: 'Stillness. No algorithm.',
    boundaries: 'They ask. I decide.',
    availability: 'By arrangement',
    portrait: 'https://placehold.co/400x600/1c1c1c/e8e0d5?text=Slate+12'
  }
];

export default function Lookbook() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <p className="text-xs tracking-[0.28em] text-muted uppercase">Lookbook</p>
        <h1 className="mt-2 font-display text-4xl tracking-tight">Look. Do not be seen.</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted max-w-2xl">
          Year patrons open the book. Guests do not. One portrait each. No ranking. No algorithm. Every ask goes to the desk.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plates.map((plate) => (
            <Link
              key={plate.cipher}
              to={`/lookbook/${plate.cipher}`}
              className="group block rounded-xl bg-surface p-4 shadow-[var(--shadow-border)] transition-shadow hover:shadow-[var(--shadow-border-hover)]"
            >
              <div className="aspect-[2/3] overflow-hidden rounded-lg bg-raised">
                <img src={plate.portrait} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="mt-3">
                <p className="text-xs tracking-[0.2em] text-muted uppercase">{plate.cipher}</p>
                <p className="mt-1 text-sm">{plate.age}</p>
                <p className="mt-1 text-sm text-muted line-clamp-2">{plate.about}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
