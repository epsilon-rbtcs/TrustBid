import { useState } from "react";
import { Link, NavLink, useLocation, useMatch } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();
  const auction = useMatch("/auction/:id");
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <style>{navStyles}</style>
      <div className="container topbar">
        <Link className="brand" to="/" onClick={close}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M16 2 29 7v8c0 7-6 12-13 15C9 27 3 22 3 15V7Z" fill="currentColor" />
            <path d="M10 11h12m-6 0v11" stroke="#080f1d" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
          TrustBid
        </Link>
        <button className="btn-primary wallet" type="button" disabled title="Wallet connection coming soon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M20 8V5H5a2 2 0 0 0 0 4h16v12H5a2 2 0 0 1-2-2V7m18 6h-5v4h5" />
          </svg>
          Connect MetaMask
        </button>
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-controls="primary"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={open ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>
        <nav id="primary" aria-label="Main" className={open ? "expanded" : ""}>
          <NavLink to="/" end onClick={close}>Explore</NavLink>
          <NavLink to="/create" onClick={close}>Create Auction</NavLink>
          <NavLink to={auction ? pathname : "/auction/1"} onClick={close}>Auction Detail</NavLink>
          <NavLink to="/my-bids" onClick={close}>My Bids</NavLink>
          <NavLink to="/disputes" onClick={close}>Dispute DAO</NavLink>
        </nav>
      </div>
    </header>
  );
}

const navStyles = `
  .site-header { background: #0f172a; border-bottom: 1px solid var(--border); }
  .topbar, .brand, #primary { display: flex; align-items: center; }
  .topbar { min-height: 76px; gap: 20px; justify-content: space-between; }
  .brand { gap: 8px; color: #f8fafc; font-size: 22px; font-weight: 800; letter-spacing: -0.7px; text-decoration: none; }
  .brand svg { color: var(--accent); }
  #primary { gap: clamp(14px, 2vw, 32px); }
  #primary a {
    color: #b3c2d8;
    padding: 26px 0 23px;
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    border-bottom: 3px solid transparent;
  }
  #primary a:hover, #primary a.active { color: var(--accent); }
  #primary a.active { border-color: currentColor; }
  .wallet { order: 1; }
  .menu-toggle { display: none; }
  @media (max-width: 960px) {
    .topbar { flex-wrap: wrap; gap: 8px; padding-block: 12px; min-height: 68px; }
    .brand { font-size: 18px; gap: 4px; }
    .brand svg { width: 26px; }
    .wallet { font-size: 12px; padding: 11px 10px; margin-left: auto; }
    .menu-toggle {
      order: 2;
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      border: 1px solid var(--border);
      border-radius: 9px;
      background: transparent;
      color: var(--text);
      cursor: pointer;
    }
    #primary { display: none; order: 3; width: 100%; }
    #primary.expanded { display: grid; gap: 4px; }
    #primary a { padding: 12px; border: 0; border-left: 3px solid transparent; }
    #primary a.active { background: #102c43; }
  }
`;
