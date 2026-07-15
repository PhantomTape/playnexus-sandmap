import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No Scan Results</h3>
          <p>Configure and start a scan to see results here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-panel glass-panel">
      <div className="results-header">
        <h2 className="panel-title">Scan Results</h2>
        <div className="scan-info">
          <span className="info-item">
            <span className="info-label">Target:</span>
            <span className="info-value">{result.target}</span>
          </span>
          <span className="info-item">
            <span className="info-label">Type:</span>
            <span className="info-value">{result.scanType}</span>
          </span>
          <span className="info-item">
            <span className="info-label">Status:</span>
            <span className={`info-value status-${result.status}`}>{result.status}</span>
          </span>
          {result.duration && (
            <span className="info-item">
              <span className="info-label">Duration:</span>
              <span className="info-value">{(result.duration / 1000).toFixed(2)}s</span>
            </span>
          )}
        </div>
      </div>

      <div className="results-content">
        {result.hosts && result.hosts.length > 0 ? (
          <div className="hosts-list">
            {result.hosts.map((host: any, index: number) => (
              <div key={index} className="host-card glass-card">
                <div className="host-header">
                  <div className="host-ip">
                    <span className="ip-address">{host.ip}</span>
                    {host.hostname && (
                      <span className="hostname">({host.hostname})</span>
                    )}
                  </div>
                  <div className={`host-status status-${host.status}`}>
                    {host.status.toUpperCase()}
                  </div>
                </div>
                
                {host.mac && (
                  <div className="host-details">
                    <span className="detail-item">
                      <span className="detail-label">MAC:</span>
                      <span className="detail-value">{host.mac}</span>
                    </span>
                    {host.vendor && (
                      <span className="detail-item">
                        <span className="detail-label">Vendor:</span>
                        <span className="detail-value">{host.vendor}</span>
                      </span>
                    )}
                  </div>
                )}

                {host.ports && host.ports.length > 0 && (
                  <div className="ports-section">
                    <h4 className="ports-title">Open Ports ({host.ports.length})</h4>
                    <div className="ports-grid">
                      {host.ports.map((port: any, pIndex: number) => (
                        <div key={pIndex} className="port-item">
                          <div className="port-number">{port.port}/{port.protocol}</div>
                          <div className="port-state">{port.state}</div>
                          {port.service && (
                            <div className="port-service">{port.service}</div>
                          )}
                          {port.version && (
                            <div className="port-version">{port.version}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No Hosts Found</h3>
            <p>The scan completed but no hosts were discovered</p>
          </div>
        )}
      </div>
    </div>
  );
};

