import { useEffect, useState } from 'react';
import { usersAPI } from '../services/api';
import MovieRow from '../components/MovieRow';
import Footer from '../components/Footer';
import './Profile.css';

function Profile(){
  const [profile, setProfile] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    fetchProfile();
  },[]);

  const fetchProfile = async ()=>{
    try{
      setLoading(true);
      const [pRes, subRes, favRes, histRes] = await Promise.all([
        usersAPI.getProfile().catch(()=>({data:{data:null}})),
        usersAPI.getSubscription().catch(()=>({data:{data:null}})),
        usersAPI.getFavorites().catch(()=>({data:{data:[]}})),
        usersAPI.getHistory().catch(()=>({data:{data:[]}}))
      ]);

      setProfile(pRes.data?.data || null);
      setSubscription(subRes.data?.data || null);
      setFavorites(favRes.data?.data || []);
      setHistory(histRes.data?.data || []);
    }catch(err){
      console.error('Profile load error', err);
    }finally{
      setLoading(false);
    }
  };

  if(loading) return <div className="loading-screen"><div className="loader"></div></div>;

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">{profile?.FirstName?.charAt(0)}</div>
        <div>
          <h2>{profile?.FirstName} {profile?.LastName}</h2>
          <p>{profile?.Email}</p>
          {subscription ? (
            <div className="subscription">
              <strong>Subscription:</strong> {subscription.PlanName} - Expires: {new Date(subscription.EndDate).toLocaleDateString()}
            </div>
          ) : (
            <div className="subscription no-sub">No active subscription</div>
          )}
        </div>
      </div>

      <div className="profile-section">
        <h3>My List</h3>
        {favorites.length === 0 ? <p>No items in your list.</p> : (
          <MovieRow title="My List" movies={favorites} favorites={favorites} />
        )}
      </div>

      <div className="profile-section">
        <h3>Watch History</h3>
        {history.length === 0 ? <p>No watch history yet.</p> : (
          <div className="history-list">
            {history.map(h=> (
              <div key={h.WatchID} className="history-item">
                <div className="history-meta">
                  <div className="history-title">{h.Title || h.movieTitle || 'Unknown'}</div>
                  <div className="history-info">Watched at: {new Date(h.WatchedAt).toLocaleString()} • Progress: {h.ProgressPercent}%</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default Profile;
