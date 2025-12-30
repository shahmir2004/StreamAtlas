import { Link } from 'react-router-dom';
import { FaPlay, FaPlus, FaCheck, FaStar } from 'react-icons/fa';
import './MovieCard.css';

function MovieCard({ movie, onAddToList, onRemoveFromList, isInList = false }) {
  const handleListAction = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInList) {
      onRemoveFromList?.(movie.MovieID);
    } else {
      onAddToList?.(movie.MovieID);
    }
  };

  // Generate placeholder image with gradient
  const posterStyle = movie.PosterUrl
    ? { backgroundImage: `url(${movie.PosterUrl})` }
    : {};

  return (
    <Link to={`/movie/${movie.MovieID}`} className="movie-card">
      <div className="movie-card-poster" style={posterStyle}>
        {!movie.PosterUrl && (
          <div className="movie-card-placeholder">
            <span>{movie.Title?.charAt(0)}</span>
          </div>
        )}
        <div className="movie-card-overlay">
          <button className="movie-card-play">
            <FaPlay />
          </button>
          <button 
            className={`movie-card-list ${isInList ? 'in-list' : ''}`}
            onClick={handleListAction}
            title={isInList ? 'Remove from My List' : 'Add to My List'}
          >
            {isInList ? <FaCheck /> : <FaPlus />}
          </button>
        </div>
      </div>
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.Title}</h3>
        <div className="movie-card-meta">
          <span className="movie-card-rating">
            <FaStar /> {movie.Rating?.toFixed(1) || 'N/A'}
          </span>
          <span className="movie-card-year">{movie.ReleaseYear}</span>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
