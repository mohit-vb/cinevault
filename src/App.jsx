import Header from "./components/Header";
import Logo from "./components/Logo";
import MovieDetails from "./components/MovieDetails";
import SearchBar from "./components/SearchBar";
import SearchResult from "./components/SearchResult";
import WatchlistButton from "./components/WatchlistButton";

import EmptySearch from "./components/EmptySearch";
import EmptyDetails from "./components/EmptyDetails";
import MovieList from "./components/MovieList";
import Details from "./components/Details";
import UserRating from "./components/UserRating";
import Tip from "./components/Tip";
import StarRating from "./components/StarRating";

export default function App() {
  return (
    <div className="app">
      <Header>
        <Logo />
        <WatchlistButton />
      </Header>

      <SearchBar />

      <main>
        <SearchResult>
          {/* <MovieList /> */}
          <EmptySearch />
        </SearchResult>
        <MovieDetails>
          <>
            <Details />
            <UserRating>
              <StarRating maxRating={10} />
            </UserRating>
            <Tip />
          </>
          {/* <EmptyDetails /> */}
        </MovieDetails>
      </main>
    </div>
  );
}
