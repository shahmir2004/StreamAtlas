import './GenreBar.css';

const genres = [
  { id: 1, name: 'Action', icon: '💥' },
  { id: 2, name: 'Adventure', icon: '🗺️' },
  { id: 3, name: 'Animation', icon: '🎨' },
  { id: 4, name: 'Comedy', icon: '😂' },
  { id: 5, name: 'Crime', icon: '🔍' },
  { id: 6, name: 'Documentary', icon: '📹' },
  { id: 7, name: 'Drama', icon: '🎭' },
  { id: 8, name: 'Fantasy', icon: '🧙' },
  { id: 9, name: 'Horror', icon: '👻' },
  { id: 10, name: 'Mystery', icon: '🔮' },
  { id: 11, name: 'Romance', icon: '💕' },
  { id: 12, name: 'Sci-Fi', icon: '🚀' },
  { id: 13, name: 'Thriller', icon: '😱' },
  { id: 14, name: 'War', icon: '⚔️' },
  { id: 15, name: 'Western', icon: '🤠' },
];

function GenreBar({ onSelectGenre, selectedGenre }) {
  return (
    <div className="genre-bar">
      <div className="genre-bar-content">
        <button
          className={`genre-item ${selectedGenre === null ? 'active' : ''}`}
          onClick={() => onSelectGenre(null)}
        >
          <span className="genre-icon">🎬</span>
          <span className="genre-name">All</span>
        </button>
        {genres.map((genre) => (
          <button
            key={genre.id}
            className={`genre-item ${selectedGenre === genre.id ? 'active' : ''}`}
            onClick={() => onSelectGenre(genre.id)}
          >
            <span className="genre-icon">{genre.icon}</span>
            <span className="genre-name">{genre.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default GenreBar;
