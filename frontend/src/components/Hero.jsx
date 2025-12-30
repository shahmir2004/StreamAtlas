import { Link } from 'react-router-dom';
import { FaPlay, FaInfoCircle } from 'react-icons/fa';
import './Hero.css';

function Hero({ movie }) {
  if (!movie) return null;

  // Generate a placeholder gradient background if no poster
  const backgroundStyle = movie.PosterUrl 
    ? { backgroundImage: `url(${movie.PosterUrl})` }
    : {};

  return (
    <div className="hero" style={backgroundStyle}>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">{movie.Title}</h1>
        <div className="hero-meta">
          <span className="hero-rating">⭐ {movie.Rating?.toFixed(1) || 'N/A'}</span>
          <span className="hero-year">{movie.ReleaseYear}</span>
          <span className="hero-duration">{movie.Duration} min</span>
          {movie.AgeRating && (
            <span className="hero-age-rating">{movie.AgeRating}</span>
          )}
        </div>
        <p className="hero-description">
          {movie.Description?.substring(0, 200)}
          {movie.Description?.length > 200 ? '...' : ''}
        </p>
        <div className="hero-buttons">
          <Link to={`/movie/${movie.MovieID}`} className="hero-btn primary">
            <FaPlay /> Watch Now
          </Link>
          <Link to={`/movie/${movie.MovieID}`} className="hero-btn secondary">
            <FaInfoCircle /> More Info
          </Link>
        </div>
      </div>
      <div className="hero-fade"></div>
    </div>
  );
}

export default Hero;
