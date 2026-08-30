import Button from "./Button";
import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="search-bar">
      <input type="text" placeholder="Search movie..." />
      <Button>
        <Search />
        <span>Search</span>
      </Button>
    </div>
  );
}
