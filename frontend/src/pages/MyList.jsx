import { useEffect, useState } from 'react';
import { usersAPI } from '../services/api';
import MovieRow from '../components/MovieRow';
import Footer from '../components/Footer';
import './MyList.css';

function MyList(){
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    fetchFavorites();
  },[]);

  const fetchFavorites = async ()=>{
    try{
      setLoading(true);
      const res = await usersAPI.getFavorites();
      setFavorites(res.data?.data || []);
    }catch(err){
      console.error('Favorites error', err);
    }finally{
      setLoading(false);
    }
  };

  const handleRemove = async (movieId)=>{
    try{
      await usersAPI.removeFavorite(movieId);
      setFavorites(prev=>prev.filter(f=>f.MovieID!==movieId));
    }catch(err){
      console.error('Remove error', err);
    }
  };

  if(loading) return <div className="loading-screen"><div className="loader"></div></div>;

  return (
    <div className="mylist-page">
      <h2>My List</h2>
      {favorites.length === 0 ? (
        <p>Your list is empty.</p>
      ) : (
        <MovieRow title="My List" movies={favorites} onRemoveFromList={handleRemove} favorites={favorites} />
      )}
      <Footer />
    </div>
  );
}

export default MyList;
