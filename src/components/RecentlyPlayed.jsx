import React from 'react';
import './RecentlyPlayed.css';
import { recentlyPlayed } from '../data/musicData';

export default function RecentlyPlayed({ onPlay }) {
  return (
    <div className="recently-played-grid">
      {recentlyPlayed.map(item => (
        <div key={item.id} className="recent-card" onClick={() => onPlay(item)}>
          <img src={item.cover} alt={item.title} className="recent-cover" />
          <div className="recent-info">
            <h3>{item.title}</h3>
          </div>
          <button className="play-overlay">
            <span>▶️</span>
          </button>
        </div>
      ))}
    </div>
  );
}