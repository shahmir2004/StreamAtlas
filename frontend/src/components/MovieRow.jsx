import { useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import MovieCard from './MovieCard';
import './MovieRow.css';

function MovieRow({ title, movies, onAddToList, onRemoveFromList, favorites = [] }) {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (rowRef.current) {
      const scrollAmount = direction === 'left' ? -600 : 600;
      rowRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (!movies || movies.length === 0) {
    return null;
  }

  const favoriteIds = favorites.map(f => f.MovieID);

  return (
    <div className="movie-row">
      <h2 className="movie-row-title">{title}</h2>
      <div className="movie-row-container">
        <button 
          className="movie-row-arrow left"
          onClick={() => scroll('left')}
        >
          <FaChevronLeft />
        </button>
        
        <div className="movie-row-content" ref={rowRef}>
          {movies.map((movie) => (
            <MovieCard 
              key={movie.MovieID} 
              movie={movie}
              onAddToList={onAddToList}
              onRemoveFromList={onRemoveFromList}
              isInList={favoriteIds.includes(movie.MovieID)}
            />
          ))}
        </div>

        <button 
          className="movie-row-arrow right"
          onClick={() => scroll('right')}
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}

export default MovieRow;
