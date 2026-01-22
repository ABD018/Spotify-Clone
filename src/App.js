import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import MusicPlayer from './components/MusicPlayer';
import RecentlyPlayed from './components/RecentlyPlayed';
import PlaylistCard from './components/PlaylistCard';
import { songs, playlists } from './data/musicData';

function App() {
  const [currentSong, setCurrentSong] = useState(songs[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentView, setCurrentView] = useState('home');

  const handlePlaySong = (song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  return (
    <div className="app">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      
      <div className="main-content">
        <TopBar />
        
        <div className="content-container">
          {currentView === 'home' && (
            <>
              <section className="section">
                <h2 className="section-title">Good evening</h2>
                <RecentlyPlayed onPlay={handlePlaySong} />
              </section>

              <section className="section">
                <h2 className="section-title">Made for you</h2>
                <div className="playlist-grid">
                  {playlists.slice(0, 6).map(playlist => (
                    <PlaylistCard key={playlist.id} playlist={playlist} />
                  ))}
                </div>
              </section>

              <section className="section">
                <h2 className="section-title">Your top mixes</h2>
                <div className="playlist-grid">
                  {playlists.slice(0, 6).map(playlist => (
                    <PlaylistCard key={playlist.id} playlist={playlist} />
                  ))}
                </div>
              </section>
            </>
          )}

          {currentView === 'search' && (
            <div className="search-view">
              <h1 className="page-title">Search</h1>
              <div className="search-input-container">
                <span className="search-icon">🔍</span>
                <input 
                  type="text" 
                  className="search-input" 
                  placeholder="What do you want to listen to?"
                />
              </div>
              
              <h2 className="section-title" style={{ marginTop: '40px' }}>Browse all</h2>
              <div className="genre-grid">
                {['Pop', 'Hip-Hop', 'Rock', 'R&B', 'Electronic', 'Indie', 'Jazz', 'Classical'].map(genre => (
                  <div key={genre} className="genre-card">
                    <h3>{genre}</h3>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentView === 'library' && (
            <div className="library-view">
              <h1 className="page-title">Your Library</h1>
              <div className="library-tabs">
                <button className="library-tab active">Playlists</button>
                <button className="library-tab">Artists</button>
                <button className="library-tab">Albums</button>
              </div>
              <div className="playlist-grid">
                {playlists.map(playlist => (
                  <PlaylistCard key={playlist.id} playlist={playlist} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <MusicPlayer 
        currentSong={currentSong}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
      />
    </div>
  );
}

export default App;