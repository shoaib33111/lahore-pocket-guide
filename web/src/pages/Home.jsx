import { useEffect, useState } from "react";
import { getPlaces } from "../services/api";
import PlaceCard from "../components/PlaceCard";

const Home = () => {
  const [places, setPlaces] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPlaces = async (query = "") => {
    try {
      setLoading(true);
      setError("");
      const data = await getPlaces(query);
      setPlaces(data.places);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlaces();
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    loadPlaces(search.trim());
  };

  return (
    <main className="page-container">
      <header className="hero-section">
        <h1>Discover Lahore</h1>
        <p>Explore places, food, culture, and landmarks across the city.</p>
      </header>
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="search"
          placeholder="Search places..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <button className="button" type="submit">Search</button>
      </form>
      {loading && <p className="status">Loading places...</p>}
      {error && <p className="status status-error">{error}</p>}
      {!loading && !error && places.length === 0 && <p className="status">No places found.</p>}
      {!loading && !error && (
        <div className="places-grid">
          {places.map((place) => <PlaceCard key={place._id} place={place} />)}
        </div>
      )}
    </main>
  );
};

export default Home;
