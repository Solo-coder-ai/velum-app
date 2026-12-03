// Velum data layer — entities and rules the House already depended on.
// One operator: Intervelum Limited. Auth remains email + password.

export type Role = 'patron' | 'companion' | 'steward';
export type MemberStatus = 'active' | 'frozen' | 'exiled' | 'pending_admit';
export type YearTier = 'look' | 'approach' | 'house' | null;

export interface Member {
  id: string;
  email: string;
  passwordRef: string;
  role: Role;
  cipher: string;
  status: MemberStatus;
  yearTier: YearTier;
  admitAt: string | null;
  includedAsksRemaining: number; // House year starts at 7
}

export interface Dossier {
  memberId: string;
  about?: string;
  boundaries?: string;
  age?: number;
  availability?: string;
  lookbookPortraitRef?: string; // companion only
  stewardNote?: string;
  history: { action: 'warned' | 'frozen' | 'restored'; date: string }[];
}

export interface VaultLikeness {
  memberId: string;
  imageRef: string;
  deskWord: string;
}

export interface LookbookPortrait {
  companionId: string;
  imageRef: string;
  cipher: string;
  age: number;
  about: string;
  boundaries: string;
  availability?: string;
}

export type AskState = 'pending_desk' | 'waiting_payment' | 'open_wire' | 'declined' | 'arranged' | 'closed';
export type AskKind = 'year' | 'extra' | 'guest';

export interface Ask {
  id: string;
  patronId: string;
  companionId?: string;
  kind: AskKind;
  state: AskState;
  paymentId?: string;
  createdAt: string;
}

export type PaymentReason = 'filing' | 'year' | 'extra_ask' | 'guest_ask';
export type PaymentState = 'due' | 'paid' | 'marked' | 'released';

export interface Payment {
  id: string;
  memberId: string;
  reason: PaymentReason;
  amount: number;
  state: PaymentState;
  askId?: string;
}

export interface Wire {
  askId: string;
  messages: { from: 'steward' | 'patron' | 'companion'; text: string; seenByDesk?: boolean }[];
  declinedBy?: 'steward' | 'companion';
  concluded: boolean;
}

export interface Marks {
  askId: string;
  metByPatron: boolean;
  metByCompanion: boolean;
  partedByPatron: boolean;
  partedByCompanion: boolean;
}

export interface Meeting {
  askId: string;
  arrangedAt: string;
  patronCipher: string;
  companionCipher: string;
}

export interface Report {
  id: string;
  fromMemberId: string;
  targetMemberId: string;
  reason: string;
  action?: 'warn' | 'freeze' | 'exile' | 'dismiss';
  createdAt: string;
}

// In-memory store enforcing the rules
export class HouseStore {
  members: Member[] = [];
  dossiers: Dossier[] = [];
  vaults: VaultLikeness[] = [];
  portraits: LookbookPortrait[] = [];
  asks: Ask[] = [];
  payments: Payment[] = [];
  wires: Wire[] = [];
  marks: Marks[] = [];
  meetings: Meeting[] = [];
  reports: Report[] = [];

  liveAsksFor(patronId: string) {
    return this.asks.filter(a => a.patronId === patronId && ['pending_desk', 'waiting_payment', 'open_wire', 'arranged'].includes(a.state));
  }

  canCreateAsk(patronId: string): boolean {
    return this.liveAsksFor(patronId).length < 3;
  }

  yearPatronMayLook(member: Member): boolean {
    return member.role === 'patron' && member.status === 'active' && !!member.yearTier;
  }

  // Rule: wrong-door login refuses; role is fixed
  // Rule: lookbook only for year patrons; guests excluded
  // Rule: max 3 live asks
  // Rule: included asks decrement; at 0 extra needs payment
  // Rule: freeze keeps vault for word-match restore
  // Rule: no phone in about/boundaries (validated at filing)
}

export const house = new HouseStore();
