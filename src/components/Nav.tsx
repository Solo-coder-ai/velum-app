import { Link } from 'react-router-dom';

export default function Nav() {
  return (
    <nav className="border-b border-white/10 bg-bg/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-6 px-4 py-3 text-xs tracking-[0.2em] uppercase text-muted">
        <Link to="/home" className="hover:text-fg">Home</Link>
        <Link to="/covenant" className="hover:text-fg">Covenant</Link>
        <Link to="/membership" className="hover:text-fg">Membership</Link>
        <Link to="/login" className="hover:text-fg">Login</Link>
        <Link to="/lookbook" className="hover:text-fg">Lookbook</Link>
        <Link to="/steward" className="hover:text-fg">Desk</Link>
      </div>
    </nav>
  );
}
