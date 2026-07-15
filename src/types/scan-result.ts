export interface Host {
  ip: string;
  hostname?: string;
  mac?: string;
  vendor?: string;
  status: 'up' | 'down' | 'unknown';
  ports: Port[];
  os?: string;
  uptime?: number;
}

export interface Port {
  port: number;
  protocol: 'tcp' | 'udp';
  state: 'open' | 'closed' | 'filtered' | 'open|filtered';
  service?: string;
  version?: string;
  product?: string;
  cpe?: string;
  scripts?: ScriptResult[];
}

export interface ScriptResult {
  id: string;
  output: string;
  data?: any;
}

export interface ScanResult {
  id: string;
  target: string;
  scanType: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  hosts: Host[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface ScanOptions {
  target: string;
  scanType: 'quick' | 'syn' | 'connect' | 'udp' | 'comprehensive' | 'stealth' | 'aggressive';
  ports?: string;
  timing?: number;
  osDetection?: boolean;
  serviceDetection?: boolean;
  versionDetection?: boolean;
  scriptScan?: boolean;
  scripts?: string[];
  outputFormat?: 'xml' | 'json' | 'text';
}

