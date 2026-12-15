import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getArtists } from "../data/artists";

function ArtistCards() {
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getArtists()
      .then((data) => setArtists(data))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading artists...</p>;

  return (
    <div className="artist-cards">
      <ul>
        {artists.map((artist, index) => (
          <li className="card" key={artist.id || index}>
            <Link to={`/artist/${encodeURIComponent(artist.id)}`}>
              <img
                src={artist.image}
                alt={artist.name}
                loading="lazy"
              />
              <h3>{artist.name}</h3>
              <p>Fandom: {artist.fandom}</p>
            </Link>
          </li>
        ))}
      </ul>

      {artists.length === 0 && (
        <p>No artists available.</p>
      )}
    </div>
  );
}

export default ArtistCards;