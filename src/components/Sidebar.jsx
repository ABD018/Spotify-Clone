import React from 'react';
import './Sidebar.css';

export default function Sidebar({ currentView, setCurrentView }) {
  const menuItems = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'search', icon: '🔍', label: 'Search' },
    { id: 'library', icon: '📚', label: 'Your Library' }
  ];

  const playlists = [
    'Liked Songs',
    'Daily Mix 1',
    'Discover Weekly',
    'Release Radar',
    'Chill Vibes',
    'Workout Mix',
    'Party Hits',
    'Rock Classics'
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">🎵</span>
          <span className="logo-text">Spotify</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${currentView === item.id ? 'active' : ''}`}
            onClick={() => setCurrentView(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-divider"></div>

      <div className="playlist-section">
        <button className="create-playlist-btn">
          <span className="plus-icon">➕</span>
          <span>Create Playlist</span>
        </button>
        
        <button className="liked-songs-btn">
          <span className="heart-icon">💜</span>
          <span>Liked Songs</span>
        </button>
      </div>

      <div className="sidebar-divider"></div>

      <div className="playlists-list">
        {playlists.map((playlist, index) => (
          <button key={index} className="playlist-item">
            {playlist}
          </button>
        ))}
      </div>

      <div className="install-app">
        <span className="download-icon">⬇️</span>
        <span>Install App</span>
      </div>
    </aside>
  );
}