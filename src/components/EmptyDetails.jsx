import { Film, Popcorn, Ticket } from "lucide-react";
export default function EmptyDetails() {
  return (
    <div className="empty-details">
      <div className="icon-group">
        <Film />
        <Popcorn />
        <Ticket />
      </div>
      <h3>Start your movie journey</h3>
      <p>
        Search for any movie, see the details, rate it and add it to your
        watchlist.
      </p>
    </div>
  );
}
