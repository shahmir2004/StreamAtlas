import { useEffect, useState } from 'react';
import GenreBar from '../components/GenreBar';
import MovieRow from '../components/MovieRow';
import { moviesAPI } from '../services/api';
import Footer from '../components/Footer';
import './Browse.css';

function Browse(){
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    fetchMovies();
  },[selectedGenre]);

  const fetchMovies = async ()=>{
    try{
      setLoading(true);
      if(selectedGenre){
        const res = await moviesAPI.getByGenre(selectedGenre, 1);
        setMovies(res.data?.data || []);
      }else{
        const res = await moviesAPI.getAll(1, 50);
        setMovies(res.data?.data || []);
      }
    }catch(err){
      console.error('Browse error', err);
    }finally{
      setLoading(false);
    }
  };

  return (
    <div className="browse-page">
      <GenreBar onSelectGenre={setSelectedGenre} selectedGenre={selectedGenre} />

      <div className="browse-results">
        {loading ? (
          <div className="loading-screen"><div className="loader"></div></div>
        ) : (
          <MovieRow title={selectedGenre ? 'Selected Genre' : 'All Movies'} movies={movies} />
        )}
      </div>

      <Footer />
    </div>
  );
}

export default Browse;
