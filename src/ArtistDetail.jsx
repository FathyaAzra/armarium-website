import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getArtists } from "./data/artists";

function ArtistDetail() {
  const { id } = useParams();

  const [artist, setArtist] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getArtists()
      .then((data) => {
        const foundArtist = data.find(
          (item) => String(item.id).trim() === id
        );

        setArtist(foundArtist || null);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading artist...</p>;

  if (!artist) {
    return <h2>Artist not found.</h2>;
  }
  return (
    <main className="artist-detail">
        <Link to="/Members">← Back to lineup</Link>
        <div className="artist-profile">
        <img src={artist.image} alt={artist.name} />

        <div className="artist-info">
          <h1>{artist.name}</h1>
          <p>Fandom: {artist.fandom}</p>
          <p>{artist.message}</p>
          <div className="artist-sns">
            {artist.sns1 && (
              <a href={artist.sns1} target="_blank" rel="noreferrer">
                X
              </a>
            )}

            {artist.sns2 && (
              <a href={artist.sns2} target="_blank" rel="noreferrer">
                SNS2
              </a>
            )}

            {artist.sns3 && (
              <a href={artist.sns3} target="_blank" rel="noreferrer">
                SNS 3
              </a>
            )}
          </div>
        </div>
        </div>
    </main>
  );
}

export default ArtistDetail;