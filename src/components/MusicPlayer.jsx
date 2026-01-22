import React, { useState, useEffect } from 'react';
import './MusicPlayer.css';

export default function MusicPlayer({ currentSong, isPlaying, setIsPlaying }) {
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(70);
  const [currentTime, setCurrentTime] = useState('0:00');

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.5;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, setIsPlaying]);

  useEffect(() => {
    const duration = 200; // 200 seconds total
    const seconds = Math.floor((progress / 100) * duration);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    setCurrentTime(`${mins}:${secs.toString().padStart(2, '0')}`);
  }, [progress]);

  return (
    <footer className="music-player">
      {/* Left - Song Info */}
      <div className="player-left">
        <img src={currentSong.cover} alt={currentSong.title} className="song-cover" />
        <div className="song-info">
          <p className="song-title">{currentSong.title}</p>
          <p className="song-artist">{currentSong.artist}</p>
        </div>
        <button className="like-btn">
          <span>🤍</span>
        </button>
      </div>

      {/* Center - Player Controls */}
      <div className="player-center">
        <div className="controls">
          <button className="control-btn">
            <span>🔀</span>
          </button>
          
          <button className="control-btn">
            <span>⏮️</span>
          </button>
          
          <button 
            className="play-btn"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            <span>{isPlaying ? '⏸️' : '▶️'}</span>
          </button>
          
          <button className="control-btn">
            <span>⏭️</span>
          </button>
          
          <button className="control-btn">
            <span>🔁</span>
          </button>
        </div>
        
        <div className="progress-container">
          <span className="time">{currentTime}</span>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            ></div>
            <div 
              className="progress-handle" 
              style={{ left: `${progress}%` }}
            ></div>
          </div>
          <span className="time">{currentSong.duration}</span>
        </div>
      </div>

      {/* Right - Volume & Options */}
      <div className="player-right">
        <button className="control-btn">
          <span>📃</span>
        </button>
        
        <button className="control-btn">
          <span>🎙️</span>
        </button>
        
        <button className="control-btn">
          <span>📡</span>
        </button>
        
        <button className="control-btn">
          <span>🔊</span>
        </button>
        
        <div className="volume-bar">
          <div 
            className="volume-fill" 
            style={{ width: `${volume}%` }}
          ></div>
        </div>
      </div>
    </footer>
  );
}