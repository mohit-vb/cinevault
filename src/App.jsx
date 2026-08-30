import Header from "./components/Header";
import Logo from "./components/Logo";
import SearchBar from "./components/SearchBar";
import WatchlistButton from "./components/WatchlistButton";

export default function App() {
  return (
    <div className="app">
      <Header>
        <Logo />
        <WatchlistButton />
      </Header>

      <SearchBar />
    </div>
  );
}
