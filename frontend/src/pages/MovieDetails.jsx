import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaPlay, FaPlus, FaCheck, FaStar, FaClock, FaCalendar } from 'react-icons/fa';
import { moviesAPI, usersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import MovieRow from '../components/MovieRow';
import Footer from '../components/Footer';
import './MovieDetails.css';

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [genres, setGenres] = useState([]);
  const [actors, setActors] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [relatedMovies, setRelatedMovies] = useState([]);
  const [isInList, setIsInList] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchMovieDetails();
    window.scrollTo(0, 0);
  }, [id]);

  const fetchMovieDetails = async () => {
    try {
      setLoading(true);
      
      // Fetch movie details
      const res = await moviesAPI.getById(id);
      const { movie: movieData, genres: genreData, actors: actorData } = res.data.data;
      setMovie(movieData);
      setGenres(genreData || []);
      setActors(actorData || []);

      // Fetch reviews
      try {
        const reviewRes = await moviesAPI.getReviews(id);
        setReviews(reviewRes.data.data || []);
      } catch (e) {
        console.log('Could not fetch reviews');
      }

      // Fetch related movies
      try {
        const allMovies = await moviesAPI.getAll(1, 20);
        setRelatedMovies(allMovies.data.data?.filter(m => m.MovieID !== parseInt(id)).slice(0, 10) || []);
      } catch (e) {
        console.log('Could not fetch related movies');
      }

      // Check if in favorites
      if (isAuthenticated) {
        try {
          const favRes = await usersAPI.getFavorites();
          const favorites = favRes.data.data || [];
          setIsInList(favorites.some(f => f.MovieID === parseInt(id)));
        } catch (e) {
          console.log('Could not check favorites');
        }
      }

      setError(null);
    } catch (err) {
      console.error('Error fetching movie:', err);
      setError('Failed to load movie details');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleList = async () => {
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }

    try {
      if (isInList) {
        await usersAPI.removeFavorite(id);
        setIsInList(false);
      } else {
        await usersAPI.addFavorite(id);
        setIsInList(true);
      }
    } catch (err) {
      console.error('Error updating favorites:', err);
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="error-screen">
        <h2>Movie not found</h2>
        <p>{error || 'The movie you are looking for does not exist.'}</p>
        <Link to="/" className="retry-btn">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="movie-details">
      {/* Hero Section */}
      <div className="movie-hero">
        <div className="movie-hero-bg" style={movie.PosterUrl ? { backgroundImage: `url(${movie.PosterUrl})` } : {}}></div>
        <div className="movie-hero-overlay"></div>
        
        <div className="movie-hero-content">
          <div className="movie-poster">
            {movie.PosterUrl ? (
              <img src={movie.PosterUrl} alt={movie.Title} />
            ) : (
              <div className="movie-poster-placeholder">
                <span>{movie.Title?.charAt(0)}</span>
              </div>
            )}
          </div>

          <div className="movie-info">
            <h1 className="movie-title">{movie.Title}</h1>
            
            <div className="movie-meta">
              <span className="movie-rating">
                <FaStar /> {movie.Rating?.toFixed(1) || 'N/A'}
              </span>
              <span className="movie-year">
                <FaCalendar /> {movie.ReleaseYear}
              </span>
              <span className="movie-duration">
                <FaClock /> {movie.Duration} min
              </span>
              {movie.AgeRating && (
                <span className="movie-age-rating">{movie.AgeRating}</span>
              )}
            </div>

            {genres.length > 0 && (
              <div className="movie-genres">
                {genres.map(g => (
                  <span key={g.GenreID} className="genre-tag">{g.GenreName}</span>
                ))}
              </div>
            )}

            <p className="movie-description">{movie.Description}</p>

            {movie.DirectorName && (
              <p className="movie-director">
                <strong>Director:</strong> {movie.DirectorName}
              </p>
            )}

            <div className="movie-actions">
              <button className="action-btn primary">
                <FaPlay /> Watch Now
              </button>
              <button 
                className={`action-btn secondary ${isInList ? 'in-list' : ''}`}
                onClick={handleToggleList}
              >
                {isInList ? <FaCheck /> : <FaPlus />}
                {isInList ? 'In My List' : 'Add to List'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Cast Section */}
      {actors.length > 0 && (
        <section className="movie-section">
          <h2>Cast</h2>
          <div className="cast-list">
            {actors.map(actor => (
              <div key={actor.ActorID} className="cast-card">
                <div className="cast-avatar">
                  {actor.Name?.charAt(0)}
                </div>
                <div className="cast-info">
                  <p className="cast-name">{actor.Name}</p>
                  <p className="cast-role">{actor.CharacterName || actor.Role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Reviews Section */}
      {reviews.length > 0 && (
        <section className="movie-section">
          <h2>Reviews</h2>
          <div className="reviews-list">
            {reviews.slice(0, 5).map(review => (
              <div key={review.ReviewID} className="review-card">
                <div className="review-header">
                  <span className="review-author">
                    {review.FirstName} {review.LastName}
                  </span>
                  <span className="review-rating">
                    <FaStar /> {review.Rating}/10
                  </span>
                </div>
                <p className="review-text">{review.ReviewText}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Movies */}
      {relatedMovies.length > 0 && (
        <MovieRow title="You May Also Like" movies={relatedMovies} />
      )}

      <Footer />
    </div>
  );
}

export default MovieDetails;
