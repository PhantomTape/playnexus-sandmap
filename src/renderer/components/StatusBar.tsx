import React from 'react';
import './StatusBar.css';

interface StatusBarProps {
  isScanning: boolean;
  progress: number;
}

export const StatusBar: React.FC<StatusBarProps> = ({ isScanning, progress }) => {
  return (
    <div className="status-bar">
      <div className="status-bar-content">
        <div className="status-indicator">
          <div className={`status-dot ${isScanning ? 'active' : ''}`}></div>
          <span className="status-text">
            {isScanning ? 'Scanning...' : 'Ready'}
          </span>
        </div>
        {isScanning && (
          <div className="status-progress">
            <span className="progress-label">Progress:</span>
            <span className="progress-value">{progress}%</span>
          </div>
        )}
        <div className="status-brand">
          <span>Play Nexus</span>
          <span className="brand-separator">|</span>
          <span>Nmap Scanner v2.0</span>
        </div>
      </div>
    </div>
  );
};

