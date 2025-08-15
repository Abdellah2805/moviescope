import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './MovieDetails.css';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`https://yts.mx/api/v2/movie_details.json?movie_id=${id}`)
      .then(response => response.json())
      .then(data => {
        if (data.data.movie) {
          setMovie(data.data.movie);
        }
        setIsLoading(false);
      })
      .catch(error => {
        console.error("Erreur lors de la récupération des détails du film :", error);
        setIsLoading(false);
      });
  }, [id]);

  if (isLoading) {
    return <p>Chargement des détails du film...</p>;
  }

  if (!movie) {
    return <p>Aucun film trouvé avec cet ID.</p>;
  }

  const { title, description_full, large_cover_image, rating } = movie;

  return (
    <div className="movie-detail-container">
      <img src={large_cover_image} alt={title} className="movie-poster" />
      <div className="movie-info">
        <h2 className="movie-title">{title}</h2>
        {rating && <p className="movie-rating">Note : ⭐ {rating} / 10</p>}
        {description_full ? (
          <p className="movie-description">{description_full}</p>
        ) : (
          <p className="movie-description">Aucune description disponible pour ce film.</p>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;