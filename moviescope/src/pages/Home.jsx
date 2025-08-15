import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import './Home.css';

const Home = ({ searchQuery }) => {
  const [allMovies, setAllMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Récupérer la liste complète des films une seule fois
    fetch('https://yts.mx/api/v2/list_movies.json?limit=50&sort_by=rating')
      .then(response => {
        if (!response.ok) {
          throw new Error('Erreur de la requête API');
        }
        return response.json();
      })
      .then(data => {
        if (data.data.movie_count === 0) {
          setHasError(true);
        } else {
          setAllMovies(data.data.movies);
        }
        setIsLoading(false);
      })
      .catch(error => {
        console.error("Erreur lors de la récupération des films :", error);
        setHasError(true);
        setIsLoading(false);
      });
  }, []); // Le tableau de dépendances est vide pour que l'effet ne s'exécute qu'une seule fois

  useEffect(() => {
    // Filtrer les films à chaque changement de la barre de recherche
    if (searchQuery) {
      const filtered = allMovies.filter(movie =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredMovies(filtered);
    } else {
      // Afficher tous les films si la barre de recherche est vide
      setFilteredMovies(allMovies);
    }
  }, [searchQuery, allMovies]);

  if (isLoading) {
    return <div className="home-page"><p className="message">Chargement des films...</p></div>;
  }

  return (
    <div className="home-page">
      <h2>Films Populaires</h2>
      {hasError ? (
        <p className="message">Aucun film trouvé pour le moment.</p>
      ) : (
        <div className="movie-list-container">
          {filteredMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;