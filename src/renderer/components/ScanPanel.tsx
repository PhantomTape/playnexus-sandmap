import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('127.0.0.1');
  const [scanType, setScanType] = useState('quick');
  const [ports, setPorts] = useState('');
  const [timing, setTiming] = useState(3);
  const [osDetection, setOsDetection] = useState(false);
  const [serviceDetection, setServiceDetection] = useState(false);
  const [versionDetection, setVersionDetection] = useState(false);
  const [scriptScan, setScriptScan] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        scanType,
        ports: ports || undefined,
        timing,
        osDetection,
        serviceDetection,
        versionDetection,
        scriptScan
      });
    }
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">Scan Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target</label>
          <input
            type="text"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="192.168.1.0/24 or example.com"
            className="glass-input neon-input"
            disabled={isScanning}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Scan Type</label>
          <select
            value={scanType}
            onChange={(e) => setScanType(e.target.value)}
            className="glass-input neon-input"
            disabled={isScanning}
          >
            <option value="quick">Quick Scan (-F)</option>
            <option value="syn">SYN Scan (-sS)</option>
            <option value="connect">Connect Scan (-sT)</option>
            <option value="udp">UDP Scan (-sU)</option>
            <option value="stealth">Stealth Scan</option>
            <option value="aggressive">Aggressive (-A)</option>
            <option value="comprehensive">Comprehensive</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Ports (optional)</label>
          <input
            type="text"
            value={ports}
            onChange={(e) => setPorts(e.target.value)}
            placeholder="80,443,8080 or 1-1000"
            className="glass-input neon-input"
            disabled={isScanning}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Timing Template: {timing}</label>
          <input
            type="range"
            min="0"
            max="5"
            value={timing}
            onChange={(e) => setTiming(parseInt(e.target.value))}
            className="neon-slider"
            disabled={isScanning}
          />
        </div>

        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={osDetection}
              onChange={(e) => setOsDetection(e.target.checked)}
              disabled={isScanning}
              className="neon-checkbox"
            />
            <span>OS Detection (-O)</span>
          </label>
        </div>

        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={serviceDetection}
              onChange={(e) => setServiceDetection(e.target.checked)}
              disabled={isScanning}
              className="neon-checkbox"
            />
            <span>Service Detection (-sV)</span>
          </label>
        </div>

        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={versionDetection}
              onChange={(e) => setVersionDetection(e.target.checked)}
              disabled={isScanning}
              className="neon-checkbox"
            />
            <span>Version Detection</span>
          </label>
        </div>

        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={scriptScan}
              onChange={(e) => setScriptScan(e.target.checked)}
              disabled={isScanning}
              className="neon-checkbox"
            />
            <span>Script Scan (-sC)</span>
          </label>
        </div>

        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}

        <button
          type="submit"
          className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}
        >
          {isScanning ? 'Stop Scan' : 'Start Scan'}
        </button>
      </form>
    </div>
  );
};

