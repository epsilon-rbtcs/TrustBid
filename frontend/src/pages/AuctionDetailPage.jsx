import { useState } from "react";
import { useParams } from "react-router-dom";
import { ethers } from "ethers";
import { computeBidCommitment } from "../services/contractService";
import EventTimeline from "../components/EventTimeline";

/**
 * Auction Detail, Commit-Reveal, Settlement & IPFS Verifier
 */
export default function AuctionDetailPage() {
  const { id } = useParams();
  const [bidEth, setBidEth] = useState("2.40");
  const [secret, setSecret] = useState("mySecret123");

  let previewHash = "Enter valid ETH amount";
  try {
    previewHash = computeBidCommitment(
      ethers.parseEther(bidEth || "0"),
      secret,
      "0x70997970C51812dc3A010C7d01b50e0d17dc79C8"
    );
  } catch {
    // ignore partial input
  }

  return (
    <div className="auction-detail">
      <div>
        <div className="panel">
          <h1 style={{ marginTop: 0 }}>Auction #{id}</h1>
          <p style={{ color: "#94a3b8" }}>
            Pending: Render asset metadata, ERC-721 Token ID, and Pinata IPFS Document Verifier links.
          </p>
        </div>
        <EventTimeline />
      </div>

      <div className="panel">
        <h2 style={{ marginTop: 0 }}>Commit-Reveal Sealed Bid</h2>
        <label style={{ display: "block", marginBottom: 10 }}>
          Bid Amount (ETH)
          <input value={bidEth} onChange={(e) => setBidEth(e.target.value)} style={{ width: "100%", padding: 10, marginTop: 4, borderRadius: 8, background: "#070b14", color: "#fff", border: "1px solid #24324d" }} />
        </label>
        <label style={{ display: "block", marginBottom: 10 }}>
          Secret Passphrase
          <input value={secret} onChange={(e) => setSecret(e.target.value)} style={{ width: "100%", padding: 10, marginTop: 4, borderRadius: 8, background: "#070b14", color: "#fff", border: "1px solid #24324d" }} />
        </label>
        <div style={{ background: "#070b14", border: "1px dashed #38bdf8", padding: 10, borderRadius: 8, fontFamily: "monospace", fontSize: "0.78rem", wordBreak: "break-all", color: "#7dd3fc", marginBottom: 12 }}>
          {previewHash}
        </div>
        <button className="btn-primary">Commit Sealed Bid</button>
      </div>
    </div>
  );
}
