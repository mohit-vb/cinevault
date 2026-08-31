export default function Button({ children, onClick, styles }) {
  return (
    <button className="btn-primary" style={styles} onClick={onClick}>
      {children}
    </button>
  );
}
