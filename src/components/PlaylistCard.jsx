import React from 'react';
import './PlaylistCard.css';

export default function PlaylistCard({ playlist }) {
  return (
    <div className="playlist-card">
      <div className="playlist-cover-wrapper">
        <img src={playlist.cover} alt={playlist.name} className="playlist-cover" />
        <button className="playlist-play-btn">
          <span>▶️</span>
        </button>
      </div>
      
      <div className="playlist-info">
        <h3 className="playlist-name">{playlist.name}</h3>
        <p className="playlist-description">{playlist.description}</p>
      </div>
    </div>
  );
}