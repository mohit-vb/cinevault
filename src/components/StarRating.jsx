import { useState } from "react";

const containerStyles = {
  display: "flex",
  alignItems: "center",
  gap: "1.6rem",
};

const starsContainerStyles = {
  display: "flex",
  alignItems: "center",
  gap: ".2rem",
};

const starStyles = {
  cursor: "pointer",
};

const ratingNumberStyles = {
  backgroundColor: "#212223",
  padding: "1rem",
  display: "flex",
  alignItems: "center",
  gap: "1rem",
  fontSize: "1.6rem",
  borderRadius: ".5rem",
};

const textStyles = {
  fontFamily: "Corinthia, cursive",
  fontSize: "2.6rem",
  color: "#d9a343",
};

export default function StarRating({
  maxRating = 5,
  color = "#c08d34",
  size = 24,
  onSetRating,
  messages = [
    "Terrible!",
    "Not good!",
    "Could be better.",
    "It was okay.",
    "Pretty decent!",
    "I liked it!",
    "Good one!",
    "Really good!",
    "Amazing!",
    "Masterpiece!",
  ],
}) {
  const [rating, setRating] = useState(0);
  const [tempRating, setTempRating] = useState(0);

  const handleRating = function (rating) {
    setRating(rating);
    onSetRating(rating);
  };

  return (
    <div style={containerStyles}>
      <div style={starsContainerStyles}>
        {Array.from({ length: maxRating }, (_, i) => (
          <Star
            key={i}
            onRate={() => handleRating(i + 1)}
            full={tempRating ? tempRating >= i + 1 : rating >= i + 1}
            onHoverIn={() => setTempRating(i + 1)}
            onHoverOut={() => setTempRating(0)}
            color={color}
            size={size}
          />
        ))}
      </div>
      <span style={ratingNumberStyles}>
        <strong>{tempRating || rating || "X"}</strong> / <strong>10</strong>
      </span>
      <p style={textStyles}>
        {messages.length === maxRating
          ? messages[tempRating ? tempRating - 1 : rating - 1]
          : tempRating || rating || ""}
      </p>
    </div>
  );
}

function Star({ onRate, full, onHoverIn, onHoverOut, color, size }) {
  return (
    <span
      role="button"
      style={starStyles}
      onClick={onRate}
      onMouseEnter={onHoverIn}
      onMouseLeave={onHoverOut}
    >
      {full ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={color}
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-star-icon lucide-star"
        >
          <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-star-icon lucide-star"
        >
          <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
        </svg>
      )}
    </span>
  );
}
