import Nav from '../components/Nav';
import { Link } from 'react-router-dom';

export default function Covenant() {
  return (
    <>
      <Nav />
    <main className="mx-auto max-w-3xl px-4 py-8">
      <p className="text-xs tracking-[0.28em] text-muted uppercase">House law</p>
      <h1 className="mt-2 font-display text-4xl tracking-tight">The covenant</h1>
      <p className="mt-4 text-sm leading-relaxed text-muted">Every admission is consent to these terms. The Steward enforces them. Patrons look. Companions are photographed. Nobody is admitted until the desk reads the word from their likeness. Nobody approaches except through the desk. The membership is how a place is held, and what the House will never sell.</p>
      <section className="mt-8 space-y-6">
        <div>
          <h2 className="font-display text-2xl">I. Majority</h2>
          <p className="mt-2 text-sm leading-relaxed">This House admits only adults. Eighteen is the floor. There is no exception.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">II. Voucher</h2>
          <p className="mt-2 text-sm leading-relaxed">The House issues a desk word. The applicant writes it by hand, holds it to their face, and photographs that likeness. The face in that picture is their unaltered face: no makeup, no filter, no wig, no lens, no other person's features. The Steward reads the word from the photograph and types it to admit — no script, no overlay, no shortcut. That likeness is held by the desk and never published. Companions never see a client. A companion's lookbook portrait stays clean; the desk word lives only in the likeness. Without a likeness and a matching desk word, nobody is admitted.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">III. Portraits</h2>
          <p className="mt-2 text-sm leading-relaxed">Only companions — women — are photographed for the lookbook. Patrons — men — have no public picture and are never shown as a face. A companion without a portrait is not in the lookbook. One portrait each. A portrait may be seen. It may not be captured. A screenshot, a save, a print, or a photograph of the screen is a violation. The House marks the viewer in the picture so a leak can be read. Every capture attempt alerts the desk. The Steward may warn, freeze, or exile.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">IV. The lookbook</h2>
          <p className="mt-2 text-sm leading-relaxed">A year opens the lookbook. Look, Approach, and House may look. A Guest is a patron without a year: he files, he is admitted, he does not look. He writes the desk. The Steward names one portrait, or refuses. One guest write is one plate. The desk carries at most three live asks for one patron. Admitted patrons who look may not write a companion. They may not collect names or numbers from a picture. They may not screenshot, save, print, or circulate a portrait. Wanting someone means asking the Steward. This lookbook is women; the men who look are patrons.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">V. The Steward</h2>
          <p className="mt-2 text-sm leading-relaxed">The Steward is the sole mediator. Every ask, every arrangement, every refusal passes the desk. Clients do not approach providers. Providers do not hunt clients.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">VI. Asks</h2>
          <p className="mt-2 text-sm leading-relaxed">A patron with a year who likes a photograph files an ask: who they are, and how to get them. A Guest files an ask with the desk and never sees the face first. The Steward answers. The desk does not quote a meeting or a rate. You may ask if she is free. A request for a price is declined. Contact shared in an ask is held by the House. When the Steward arranges a meeting, both sides mark that they have met. When they have gone their separate ways, both mark that they have parted. The desk watches those marks. A meeting without both is unfinished.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">VII. Conduct</h2>
          <p className="mt-2 text-sm leading-relaxed">Respect is not optional. Harassment, threats, coercion, attempts to circumvent the desk, or capturing a portrait are grounds for an immediate freeze.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">VIII. Freeze and exile</h2>
          <p className="mt-2 text-sm leading-relaxed">The Steward may freeze or decline any member. Frozen members cannot look, ask, or appear. Exile is final unless the Steward restores them.</p>
        </div>
      </section>
      <div className="mt-8 flex gap-4">
        <Link to="/login" className="text-sm underline">Request admission</Link>
        <Link to="/membership" className="text-sm underline">Read the membership</Link>
      </div>
    </main>
    </>
  );
}
