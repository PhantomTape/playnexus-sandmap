import React from 'react';
import './TitleBar.css';

export const TitleBar: React.FC = () => {
  return (
    <div className="title-bar">
      <div className="title-bar-content">
        <div className="title-bar-left">
          <div className="logo">
            <div className="logo-icon">⚡</div>
            <span className="logo-text">Play Nexus</span>
          </div>
          <div className="title-separator">|</div>
          <span className="app-title">Sandmap Nmap GUI</span>
        </div>
        <div className="title-bar-right">
          <button 
            className="title-bar-button minimize"
            onClick={() => window.electronAPI.window.minimize()}
            title="Minimize"
          >
            <svg width="12" height="12" viewBox="0 0 12 12">
              <rect x="0" y="5" width="12" height="2" fill="currentColor"/>
            </svg>
          </button>
          <button 
            className="title-bar-button maximize"
            onClick={() => window.electronAPI.window.maximize()}
            title="Maximize"
          >
            <svg width="12" height="12" viewBox="0 0 12 12">
              <rect x="1" y="1" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </button>
          <button 
            className="title-bar-button close"
            onClick={() => window.electronAPI.window.close()}
            title="Close"
          >
            <svg width="12" height="12" viewBox="0 0 12 12">
              <path d="M1 1 L11 11 M11 1 L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

