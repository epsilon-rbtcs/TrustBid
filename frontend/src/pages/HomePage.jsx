import { useState } from "react";
import { Link } from "react-router-dom";
import AuctionCard from "../components/AuctionCard";

const MOCK_AUCTIONS = [
  { id: 1, title: "Rare Rolex Submariner (1968)", seller: "0xAlice...91c2", tokenId: 14, phase: "COMMIT", startPrice: "2.00 ETH", minDeposit: "0.50 ETH", cid: "QmX9a...4k2P" },
  { id: 2, title: "2021 Used Car Inspection Lot", seller: "0xMotor...44a1", tokenId: 11, phase: "REVEAL", startPrice: "18.00 ETH", minDeposit: "2.00 ETH", cid: "QmP3...8mR1" },
  { id: 3, title: "Genesis Digital Artwork #04", seller: "0xStudio...22d8", tokenId: 8, phase: "SETTLED", startPrice: "1.50 ETH", minDeposit: "0.25 ETH", cid: "QmA7...2zW9" },
  { id: 4, title: "Leica M3 Vintage Lens", seller: "0x9aF0...77d2", tokenId: 9, phase: "DISPUTED", startPrice: "1.20 ETH", minDeposit: "0.30 ETH", cid: "QmD5...7vN3" },
];

/**
 * Explore Auctions Dashboard
 */
export default function HomePage() {
  const [filter, setFilter] = useState("ALL");
  const filtered = filter === "ALL" ? MOCK_AUCTIONS : MOCK_AUCTIONS.filter((a) => a.phase === filter);

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>Explore Auctions</h1>
          <p>Browse sealed-bid auctions by phase.</p>
        </div>
        <Link to="/create" className="btn-primary" style={{ textDecoration: "none" }}>
          + Create Auction
        </Link>
      </div>

      <div className="filters" role="group" aria-label="Auction phase">
        {["ALL", "COMMIT", "REVEAL", "SETTLED", "DISPUTED"].map((tab) => (
          <button
            key={tab}
            className="btn-secondary"
            aria-pressed={filter === tab}
            onClick={() => setFilter(tab)}
          >
            {tab.toLowerCase()}
          </button>
        ))}
      </div>

      <div className="auctions">
        {filtered.map((a) => (
          <AuctionCard key={a.id} auction={a} />
        ))}
      </div>
    </div>
  );
}
