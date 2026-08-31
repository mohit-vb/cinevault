import { Star } from "lucide-react";

export default function Details() {
  return (
    <div className="details">
      <div className="details__poster" role="image">
        &nbsp;
      </div>
      <div className="details__detail">
        <h4 className="details__title">Interstellar</h4>
        <div className="details__metadata">
          <span>2010</span> | <span>PG-13</span> |{" "}
          <span>Language : English</span> |
          <span>
            <Star />
            8.2 ( 10 )
          </span>
        </div>
        <p>
          <strong>Director : </strong> <span>James Gunn</span>
        </p>
        <p>
          <strong>Actors : </strong>{" "}
          <span>Chris Pratt, Zoe Saldaña, Dave Bautista</span>
        </p>
        <p>
          <strong>Plot:</strong> The Guardians struggle to keep together as a
          team while dealing with their personal family issues, notably
          Star-Lord's encounter with his father, the ambitious celestial being
          Ego.
        </p>
        <div className="details__genre">
          {"action, adeventure, comedy".split(",").map((genre, i) => (
            <span key={genre + i}>{genre.trim()}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
