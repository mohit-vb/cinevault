import Header from "./components/Header";
import Logo from "./components/Logo";
import WatchlistButton from "./components/WatchlistButton";

export default function App() {
  return (
    <div>
      <Header>
        <Logo />
        <WatchlistButton />
      </Header>
    </div>
  );
}
