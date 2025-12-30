import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { moviesAPI } from '../services/api';
import MovieRow from '../components/MovieRow';
import Footer from '../components/Footer';
import './Search.css';

function Search(){
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
    if(q.trim()) fetchSearch();
  },[q]);

  const fetchSearch = async ()=>{
    try{
      setLoading(true);
      const res = await moviesAPI.search({ q });
      setResults(res.data?.data || []);
      setError(null);
    }catch(err){
      console.error('Search error', err);
      setError('Search failed');
    }finally{
      setLoading(false);
    }
  };

  return (
    <div className="search-page">
      <div className="search-header">
        <h2>Search results for "{q}"</h2>
      </div>

      {loading ? (
        <div className="loading-screen"><div className="loader"></div></div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : (
        <div className="search-results">
          {results.length === 0 ? (
            <p>No results found.</p>
          ) : (
            <MovieRow title={`Results (${results.length})`} movies={results} />
          )}
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Search;
