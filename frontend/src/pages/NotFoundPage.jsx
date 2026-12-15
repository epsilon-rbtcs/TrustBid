import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="panel">
      <h1 style={{ marginTop: 0 }}>404 — Page Not Found</h1>
      <Link to="/">Return to Explore Auctions</Link>
    </div>
  );
}
