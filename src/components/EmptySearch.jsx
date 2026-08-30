import { Search, Star, Bookmark } from "lucide-react";

const howList = [
  { id: 1, title: "Find", desc: "Search any movie", icon: Search },
  {
    id: 2,
    title: "Rate",
    desc: "Give a movie your personal rating",
    icon: Star,
  },
  {
    id: 3,
    title: "Remember",
    desc: "Add movies to your watchlist to keep track.",
    icon: Bookmark,
  },
];

export default function EmptySearch() {
  return (
    <div className="empty-search">
      <h3>How it works</h3>
      <ul>
        {howList.map(({ id, title, desc, icon: Icon }) => (
          <li key={id}>
            <Icon />
            <h4>{title}</h4>
            <p>{desc}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
