import Nav from '../components/Nav';
import { Link } from 'react-router-dom';

export default function Membership() {
  return (
    <>
      <Nav />
    <main className="mx-auto max-w-3xl px-4 py-8">
      <p className="text-xs tracking-[0.28em] text-muted uppercase">House law</p>
      <h1 className="mt-2 font-display text-4xl tracking-tight">Membership</h1>
      <p className="mt-4 text-sm leading-relaxed text-muted">This is the membership of the House. The covenant is house law. This agreement is how a person holds a place, what they pay the desk, and what the House will never sell. Filing a dossier, ticking the desk word, or remaining admitted is acceptance. The Steward keeps the only original. The operator is Intervelum Limited (RC number to be entered when CAC issues it), seated in Lagos, Lagos State, Nigeria.</p>
      <p className="mt-4 text-xs tracking-wide text-muted">SEALED 8 SEPTEMBER 2026 · POSTED AT THE DESK</p>
      <section className="mt-8 space-y-6 text-sm leading-relaxed">
        <div>
          <h2 className="font-display text-2xl">I. The House</h2>
          <p className="mt-2">The House is Velum, a private members' club. The door is intervelum.com. It vets adults, keeps a lookbook of admitted companions, and carries introductions through a single Steward. It is not open to the public. Admission is a privilege, not a right. The operator of the desk and of the House is Intervelum Limited (RC number to be entered when CAC issues it), a private company to be incorporated under the laws of the Federal Republic of Nigeria, seated in Lagos, Lagos State, Nigeria. Notices to the House may be sent to desk@intervelum.com. Until the RC number is written here, the Steward remains the natural person at the desk, acting for that company.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">II. What this is not</h2>
          <p className="mt-2">The House is not an employer. It is not an agency for sexual services. It is not a brothel, a catalogue, or a marketplace. It does not sell a person, an hour, or a meeting. It does not take a share of any money, gift, or benefit that two members may exchange after they have left the desk. Presence marks are a ledger of safety, not an invoice. If a member treats this House as a place to buy or sell sex, the place is forfeit.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">III. Parties and roles</h2>
          <p className="mt-2">There are three roles and a door without a year. A Patron is a man who looks, files asks, and pays the tariff. A Guest is a patron who has not taken a year: he may not look; each named approach he files with the desk is the guest ask. A Companion is a woman photographed for the lookbook and is never approached except through the desk. The Steward is the sole mediator: admission, every ask, every arrangement, every refusal, freeze, and exile. A member holds one role. A member is one natural person. Nobody files for a third party. Nobody is a company in this House.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">IV. Majority</h2>
          <p className="mt-2">Eighteen is the floor. There is no exception, no costume, no joke. A member warrants they are eighteen or older, of sound mind, and free to contract. A member warrants they are not trafficking, procuring, or presenting another person. The House will report a suspected minor, and the membership ends at once.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">V. Admission</h2>
          <p className="mt-2">Nobody is admitted until the Steward has read a desk word from a likeness photographed against the applicant's unaltered face. The word is issued by the House. It is written by hand. It is not typed, overlaid, or performed by a program. The face is the face they wear in the world: no makeup, no filter, no wig, no lens, no borrowed features. A likeness that disguises them may be declined. The Steward may decline any dossier, with or without a note, and need not give a reason that would identify another member. A pending file is not a membership. A declined file is not a membership.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">VI. The veil</h2>
          <p className="mt-2">Patrons have no public picture. Companions never see a patron's likeness. A companion's lookbook portrait is the only face the House publishes to members, and only to admitted patrons and the Steward. A member will not copy, scrape, reverse-search, reprint, screenshot, photograph the screen, or circulate a portrait or a cipher outside the House. A capture attempt alerts the desk. The Steward may warn, freeze, or exile on that alert. A companion licenses that one lookbook portrait to the House for as long as they are admitted, and for a reasonable time after exile so the record of asks is not a hole. The likeness itself is never licensed for publication.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">VII. The desk</h2>
          <p className="mt-2">Every approach passes the desk. A patron does not write a companion. A companion does not hunt a patron. Names, numbers, maps, and meeting places are carried by the Steward or not at all. The desk does not quote a meeting or a rate. A patron may ask if she is free. A request for a price is declined. Contact shared in an ask is held by the House. The Steward may refuse to carry an ask, may delay it, and may close it. There is no algorithm and no appeal to a crowd.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">VIII. Asks</h2>
          <p className="mt-2">A patron who wants a portrait files an ask: who they are, and how an introduction may be carried. The Steward answers. The desk does not quote a meeting or a rate. A patron may ask if she is free. A request for a price is declined. An ask is not a booking. An arrangement is not a contract between the House and either member for what happens after they meet. The House's work ends at the introduction it has agreed to carry. Anything two adults then choose is theirs.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">IX. Meetings and marks</h2>
          <p className="mt-2">When the Steward has arranged a meeting, both members mark that they have met. When they have gone their separate ways, both mark that they have parted. Both marks are a duty to the desk. A meeting without both is unfinished. A false mark is grounds for freeze. The marks do not release money. They do not prove consent to anything beyond presence. They do not make the House a party to the meeting.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">X. Conduct</h2>
          <p className="mt-2">Respect is not optional. Harassment, threats, coercion, blackmail, recording without consent, intoxication used as a weapon, and any attempt to circumvent the desk are grounds for immediate freeze and, at the Steward's hand, exile. A member will not ask the House to collect a debt, a gift, or a fee from another member. A member who is harmed will tell the Steward and, where a crime is involved, the police. The House is not a court.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">XI. The tariff</h2>
          <p className="mt-2">The House is paid only as the desk posts: a filing for the work of reading a dossier; a year, chosen as Look, Approach, or House, for the right to look; a guest ask for a patron who will not take a year; an ask for each named approach beyond what that year includes. Look includes one ask. Approach includes four. House includes seven and a seat when the House calls a salon. A salon ask after those are spent sits at the share the desk names for that sitting, usually four-fifths of the posted ask tariff. A guest ask sits above the year-holder's extra ask, because he has not paid to look. One guest write is one named plate. The desk carries at most three live asks for one patron at a time. Unused included asks die with the year and are not returned. Amounts are the tariff posted by the Steward, which is Schedule A to this agreement and may be revised on notice. Filing is for work already done and is not returned. An ask is for the carrying, not for a particular ending — an included ask is still spent if the Steward refuses it. A guest ask is spent when it is filed with the desk, even if the Steward will not carry it. Asking the same portrait again in the same year does not spend another ask. Exile forfeits the year. The House will never invoice a percentage of a meeting, a companion's time, or a patron's generosity.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">XII. Independent adults</h2>
          <p className="mt-2">Members are not staff. Companions are not placed, rostered, or priced. Patrons are not owed a person. Each member is responsible for their own words, their own travel, their own health, and their own legality. Nothing in this agreement makes the House a partner, joint venturer, or agent of a member, except that the Steward is the House's agent at the desk.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">XIII. Likeness and records</h2>
          <p className="mt-2">The House keeps what it must keep to run the desk: identity to the operator, a cipher to the membership, a likeness to the Steward, a portrait where a companion has given one, asks, marks, and a log of freeze and exile. The lookbook portrait and the desk likeness are held apart. The likeness is encrypted, opened only by the Steward, and logged. It is never in the lookbook, never published, never sold, and never shown to companions. Pending likenesses are not kept after a decline. An admitted likeness is kept while the place is live. After a quiet close it is deleted. After freeze or exile it may be kept so a ban is not blind. Personal data is processed to admit, to protect, and to carry introductions — the legitimate running of a private club — and as required by the Nigeria Data Protection Act. Intervelum Limited (RC number to be entered when CAC issues it) is the data controller. A member may ask what is held on them by writing desk@intervelum.com. Deletion that would blind the desk to a freeze or a crime will be refused. The House does not sell lists.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">XIV. Freeze and exile</h2>
          <p className="mt-2">The Steward may freeze or decline any member. Frozen members cannot look, ask, or appear. Exile is final unless the Steward restores them. Freeze and exile do not require a trial. The House may keep a record so that a banned person cannot file again under a new cipher. A member may close their own place by writing the desk; closing does not unwind an ask already carried, and does not return the year.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">XV. Term</h2>
          <p className="mt-2">Membership begins when the Steward admits and lasts until the year ends, the member closes, or the Steward freezes or exiles. A year that is not renewed is a quiet close. The veil, the duty not to circulate portraits, and the duty not to name the House's members survive close, freeze, and exile.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">XVI. Circumvention</h2>
          <p className="mt-2">A member will not take a lookbook portrait to another room in order to skip the desk. A member will not screenshot, save, print, or photograph a portrait. A member will not press for a number, a handle, or a meeting the Steward has not carried. A member will not recruit from the House for a third venue. Breach of this article is a warning, a freeze, or exile, and the House may keep the tariff already paid.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">XVII. Liability</h2>
          <p className="mt-2">The House vets with a desk word and a Steward's eyes. It does not guarantee that a member is who they claim once they have left the photograph, nor that a meeting in the world will be safe, pleasant, or legal. To the fullest extent Nigerian law allows, the House is not liable for the acts or omissions of members, for travel, for illness, or for a meeting it did not attend. Nothing in this article excludes liability for fraud, for death or personal injury caused by the House's own negligence, or for any matter the law will not let a club write away. The House's total liability to a member in any year is capped at the tariff that member paid in that year.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">XVIII. Law</h2>
          <p className="mt-2">This agreement is between the member and Intervelum Limited (RC number to be entered when CAC issues it). It is governed by the laws of the Federal Republic of Nigeria. The courts of Lagos State have exclusive jurisdiction, except that the House may seek an injunction anywhere a portrait, a likeness, or a name has escaped. If an article is struck, the rest stands. This agreement and the covenant are the entire terms of membership. Silence from the desk is not a waiver. A member may not assign their place.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">XIX. Acceptance</h2>
          <p className="mt-2">You accept by filing a dossier, by attesting the desk word, or by remaining admitted after this text is posted. You confirm you have read the covenant and this agreement. You confirm you are eighteen. You confirm you are not buying a person and not selling one.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">SCHEDULE A</h2>
          <h3 className="mt-2 font-display text-xl">The tariff</h3>
          <p className="mt-2">Filing at seal. Then a year if you want to look: Look, Approach, or House. Or remain a Guest and write the desk without portraits, at the guest ask. Extra asks for a year sit below that. Companions pay no year.</p>
          <div className="mt-4 space-y-4">
            <div>
              <p className="font-medium">Filing</p>
              <p>Patron</p>
              <p>₦15,000</p>
              <p>When the dossier is sealed. For the reading. Not returned. Not a subscription.</p>
            </div>
            <div>
              <p className="font-medium">Look</p>
              <p>Patron · year</p>
              <p>₦200,000</p>
              <p>On admission, if they take a year. Lookbook. One ask included. Further asks at the member ask tariff, below the guest ask.</p>
            </div>
            <div>
              <p className="font-medium">Approach</p>
              <p>Patron · year</p>
              <p>₦300,000</p>
              <p>On admission, if they take a year. Lookbook. Four asks included. Further asks at the member ask tariff, below the guest ask.</p>
            </div>
            <div>
              <p className="font-medium">House</p>
              <p>Patron · year</p>
              <p>₦500,000</p>
              <p>On admission, if they take a year. Lookbook. Seven asks included. A seat when the salon is called. Extra asks below the guest tariff. Salon asks at the share named for that sitting.</p>
            </div>
            <div>
              <p className="font-medium">Ask</p>
              <p>Patron</p>
              <p>₦75,000</p>
              <p>When a year-holder files an ask beyond what the year includes. One named approach from a portrait. Posted below the guest ask so a year is cheaper than stacking singles.</p>
            </div>
            <div>
              <p className="font-medium">Guest ask</p>
              <p>Patron without a year</p>
              <p>₦100,000</p>
              <p>Each time he writes the desk without looking. The Steward names a portrait or refuses. Spent when filed. Posted high so a year is the cheaper door.</p>
            </div>
            <div>
              <p className="font-medium">Companion's place</p>
              <p>Companion</p>
              <p>No year. No placement fee. Never a share of a meeting.</p>
            </div>
          </div>
          <p className="mt-4">House law is also the covenant. Both bind.</p>
        </div>
      </section>
      <div className="mt-8">
        <Link to="/login" className="text-sm underline">Request admission</Link>
      </div>
    </main>
    </>
  );
}
