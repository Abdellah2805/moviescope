import React from 'react';
import { Link } from 'react-router-dom';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  const movieImage = movie.medium_cover_image ? (
    <img src={movie.medium_cover_image} alt={movie.title} />
  ) : (
    <div className="placeholder-image">Image non disponible</div>
  );

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.id}`}>
        <div className="movie-image">
          {movieImage}
        </div>
        <div className="movie-info">
          <h3>{movie.title}</h3>
          <p>⭐ {movie.rating}</p>
        </div>
      </Link>
    </div>
  );
};

export default MovieCard;