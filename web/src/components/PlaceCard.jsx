import { Link } from "react-router-dom";
import { useState } from "react";

const PlaceCard = ({ place }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="place-card">
      {place.imageUrl && !imageFailed ? (
        <img
          className="place-card-image"
          src={place.imageUrl}
          alt={place.name}
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div
          className="place-card-placeholder"
          role="img"
          aria-label="No Image"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#e5e7eb",
            color: "#6b7280",
            fontWeight: "600",
          }}
        >
          No Image
        </div>
      )}
      <div className="place-card-body">
        <h2>{place.name}</h2>
        <p>{place.category}</p>
        <p className="place-area">{place.area}</p>
        <Link className="button" to={`/places/${place._id}`}>View Details</Link>
      </div>
    </article>
  );
};

export default PlaceCard;
