import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaUser, FaBars, FaTimes } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  // Handle scroll effect
  useState(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-text">STREAMFLIX</span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="navbar-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/browse">Browse</Link></li>
          {isAuthenticated && (
            <li><Link to="/my-list">My List</Link></li>
          )}
        </ul>

        {/* Right Section */}
        <div className="navbar-right">
          {/* Search */}
          <div className={`search-container ${searchOpen ? 'open' : ''}`}>
            <form onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </form>
            <button 
              className="search-btn"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <FaSearch />
            </button>
          </div>

          {/* User Menu */}
          {isAuthenticated ? (
            <div className="user-menu">
              <button className="user-btn">
                <FaUser />
                <span className="user-name">{user?.firstName}</span>
              </button>
              <div className="user-dropdown">
                <Link to="/profile">Profile</Link>
                <Link to="/my-list">My List</Link>
                <button onClick={handleLogout}>Log Out</button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="login-btn">
              Log In
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
        <Link to="/browse" onClick={() => setMobileMenuOpen(false)}>Browse</Link>
        {isAuthenticated ? (
          <>
            <Link to="/my-list" onClick={() => setMobileMenuOpen(false)}>My List</Link>
            <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>Profile</Link>
            <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }}>
              Log Out
            </button>
          </>
        ) : (
          <Link to="/login" onClick={() => setMobileMenuOpen(false)}>Log In</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
