import { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import GenreBar from '../components/GenreBar';
import Footer from '../components/Footer';
import { moviesAPI, usersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Home.css';

function Home() {
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [featuredMovies, setFeaturedMovies] = useState([]);
  const [allMovies, setAllMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchData();
  }, [isAuthenticated]);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch featured movies
      const featuredRes = await moviesAPI.getFeatured();
      const featured = featuredRes.data.data || [];
      setFeaturedMovies(featured);
      
      // Set random featured movie for hero
      if (featured.length > 0) {
        const randomIndex = Math.floor(Math.random() * featured.length);
        setFeaturedMovie(featured[randomIndex]);
      }

      // Fetch all movies
      const moviesRes = await moviesAPI.getAll(1, 50);
      setAllMovies(moviesRes.data.data || []);

      // Fetch favorites if authenticated
      if (isAuthenticated) {
        try {
          const favRes = await usersAPI.getFavorites();
          setFavorites(favRes.data.data || []);
        } catch (e) {
          console.log('Could not fetch favorites');
        }
      }

      setError(null);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load movies. Please check if the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToList = async (movieId) => {
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }
    try {
      await usersAPI.addFavorite(movieId);
      const favRes = await usersAPI.getFavorites();
      setFavorites(favRes.data.data || []);
    } catch (err) {
      console.error('Error adding to favorites:', err);
    }
  };

  const handleRemoveFromList = async (movieId) => {
    try {
      await usersAPI.removeFavorite(movieId);
      setFavorites(prev => prev.filter(f => f.MovieID !== movieId));
    } catch (err) {
      console.error('Error removing from favorites:', err);
    }
  };

  // Group movies by different categories
  const topRatedMovies = [...allMovies]
    .sort((a, b) => (b.Rating || 0) - (a.Rating || 0))
    .slice(0, 10);

  const recentMovies = [...allMovies]
    .sort((a, b) => (b.ReleaseYear || 0) - (a.ReleaseYear || 0))
    .slice(0, 10);

  const actionMovies = allMovies.filter(m => 
    m.Title?.toLowerCase().includes('dark') || 
    m.Title?.toLowerCase().includes('gladiator') ||
    m.Title?.toLowerCase().includes('avatar')
  );

  const sciFiMovies = allMovies.filter(m => 
    m.Title?.toLowerCase().includes('inception') || 
    m.Title?.toLowerCase().includes('interstellar') ||
    m.Title?.toLowerCase().includes('dune') ||
    m.Title?.toLowerCase().includes('blade') ||
    m.Title?.toLowerCase().includes('avatar')
  );

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <p>Loading StreamFlix...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-screen">
        <h2>Oops! Something went wrong</h2>
        <p>{error}</p>
        <button onClick={fetchData} className="retry-btn">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="home">
      {/* Hero Banner */}
      <Hero movie={featuredMovie} />

      {/* Main Content */}
      <div className="home-content">
        {/* Featured Movies */}
        <MovieRow 
          title="Featured Movies" 
          movies={featuredMovies}
          onAddToList={handleAddToList}
          onRemoveFromList={handleRemoveFromList}
          favorites={favorites}
        />

        {/* Top Rated */}
        <MovieRow 
          title="Top Rated" 
          movies={topRatedMovies}
          onAddToList={handleAddToList}
          onRemoveFromList={handleRemoveFromList}
          favorites={favorites}
        />

        {/* Recently Released */}
        <MovieRow 
          title="Recently Released" 
          movies={recentMovies}
          onAddToList={handleAddToList}
          onRemoveFromList={handleRemoveFromList}
          favorites={favorites}
        />

        {/* Sci-Fi Collection */}
        {sciFiMovies.length > 0 && (
          <MovieRow 
            title="Sci-Fi Collection" 
            movies={sciFiMovies}
            onAddToList={handleAddToList}
            onRemoveFromList={handleRemoveFromList}
            favorites={favorites}
          />
        )}

        {/* My List (if authenticated and has favorites) */}
        {isAuthenticated && favorites.length > 0 && (
          <MovieRow 
            title="My List" 
            movies={favorites}
            onAddToList={handleAddToList}
            onRemoveFromList={handleRemoveFromList}
            favorites={favorites}
          />
        )}
      </div>

      <Footer />
    </div>
  );
}

export default Home;
