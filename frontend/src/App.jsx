import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CreateAuctionPage from "./pages/CreateAuctionPage";
import AuctionDetailPage from "./pages/AuctionDetailPage";
import MyBidsPage from "./pages/MyBidsPage";
import DisputesPage from "./pages/DisputesPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter>
      <title>TrustBid | Auction Marketplace</title>
      <style>{shellStyles}</style>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreateAuctionPage />} />
          <Route path="/auction/:id" element={<AuctionDetailPage />} />
          <Route path="/my-bids" element={<MyBidsPage />} />
          <Route path="/disputes" element={<DisputesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

const shellStyles = `
  :root {
    color-scheme: dark;
    --bg: #080f1d;
    --text: #e2e8f0;
    --text-h: #f8fafc;
    --border: #24324d;
    --accent: #38bdf8;
    font-size: 16px;
    line-height: 1.5;
  }
  #root { width: 100%; border: 0; text-align: left; }
  #root * { box-sizing: border-box; }
  .container { width: min(1248px, 100%); padding-inline: clamp(16px, 4vw, 40px); margin: auto; }
  main.container { margin-block: clamp(32px, 5vw, 64px); overflow-wrap: anywhere; }
  h1, h2, h3 { line-height: 1.2; font-weight: 700; letter-spacing: -0.025em; }
  h1 { font-size: clamp(28px, 4vw, 40px); margin: 0 0 10px; }
  h2 { font-size: 22px; }
  p { color: #aab9ce; }
  a { color: var(--accent); }
  :focus-visible { outline: 3px solid #7dd3fc; outline-offset: 3px; }
  .panel { border: 1px solid var(--border); background: #101b30; padding: 20px; border-radius: 14px; }
  .btn-primary, .btn-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 11px 16px;
    border-radius: 9px;
    font: 600 14px/1.4 var(--sans);
    text-decoration: none;
    cursor: pointer;
  }
  .btn-primary { background: var(--accent); color: #061526; border: 0; }
  .btn-primary:hover:not(:disabled) { background: #7dd3fc; }
  .btn-primary:disabled { cursor: not-allowed; }
  .btn-secondary { background: transparent; color: #b3c2d8; border: 1px solid var(--border); }
  .btn-secondary:hover, .btn-secondary[aria-pressed="true"] {
    color: var(--accent);
    background: #102c43;
    border-color: var(--accent);
  }
  .page-heading { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
  .filters { display: flex; flex-wrap: wrap; gap: 8px; margin: 32px 0 20px; }
  .filters button { padding: 8px 14px; border-radius: 24px; text-transform: capitalize; }
  .auctions { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 265px), 1fr)); gap: 16px; }
  .auctions h3 { font-size: 19px; }
  .auctions .btn-primary { background: #1a3450; color: #7dd3fc; }
  .auctions .btn-primary:hover { color: #061526; }
  .auction-detail { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 18px; }
  .auction-detail .panel + .panel { margin-top: 18px; }
  @media (max-width: 720px) {
    .filters { gap: 5px; margin-block: 24px 16px; }
    .filters button { flex: auto; font-size: 12px; padding: 10px 6px; }
    .auction-detail { grid-template-columns: minmax(0, 1fr); }
  }
`;
