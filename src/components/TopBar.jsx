import React from 'react';
import './TopBar.css';

export default function TopBar() {
  return (
    <header className="topbar">
      <div className="navigation-buttons">
        <button className="nav-btn back-btn">
          <span>◀</span>
        </button>
        <button className="nav-btn forward-btn">
          <span>▶</span>
        </button>
      </div>

      <div className="user-section">
        <button className="upgrade-btn">
          Upgrade
        </button>
        
        <button className="user-profile">
          <div className="avatar">
            <span>A</span>
          </div>
          <span className="username">Aman</span>
          <span className="dropdown-icon">▼</span>
        </button>
      </div>
    </header>
  );
}