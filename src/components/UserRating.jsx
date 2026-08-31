export default function UserRating({ children }) {
  return (
    <div className="user-rating">
      <h3>Your rating</h3>
      {children}
    </div>
  );
}
