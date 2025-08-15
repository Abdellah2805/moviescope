import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
    onSearch(event.target.value);
  };

  return (
    <header className="header">
      <h1 className="title">
        <Link to="/">MovieScope</Link>
      </h1>
      <div className="search-container">
        <input
          type="text"
          placeholder="Rechercher un film..."
          value={searchQuery}
          onChange={handleSearchChange}
          className="search-input"
        />
      </div>
      <nav>
        <ul className="navList">
          <li>
            <Link to="/" className="navLink">Accueil</Link>
          </li>
          <li>
            <Link to="/about" className="navLink">À propos</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;