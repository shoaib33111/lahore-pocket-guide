import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getPlaceById } from "../services/api";

const PlaceDetail = () => {
  const { id } = useParams();
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPlace = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getPlaceById(id);
        setPlace(data.place);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadPlace();
  }, [id]);

  if (loading) return <main className="page-container"><p className="status">Loading place...</p></main>;
  if (error) return <main className="page-container"><p className="status status-error">{error}</p></main>;
  if (!place) return <main className="page-container"><p className="status">Place not found.</p></main>;

  return (
    <main className="page-container">
      <Link className="back-link" to="/">Back to Home</Link>
      <article className="place-detail">
        {place.imageUrl ? (
          <img className="detail-image" src={place.imageUrl} alt={place.name} />
        ) : (
          <div className="detail-placeholder" role="img" aria-label="Place placeholder" />
        )}
        <div className="detail-content">
          <h1>{place.name}</h1>
          <div className="detail-meta">
            <span>{place.category}</span>
            <span>{place.area}</span>
          </div>
          <p><strong>Address:</strong> {place.address}</p>
          <p>{place.description}</p>
        </div>
      </article>
    </main>
  );
};

export default PlaceDetail;
