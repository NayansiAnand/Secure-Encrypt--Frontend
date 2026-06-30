import { useState, useEffect } from 'react';
import { 
  ThunderboltOutlined, 
  LockOutlined, 
  KeyOutlined, 
  SafetyOutlined, 
  HistoryOutlined, 
  CodeOutlined, 
  DashboardOutlined,
  CompassOutlined
} from '@ant-design/icons';

const Dashboard = ({ analytics, history, consoleLogs, setActiveTab }) => {
  const [sessionTime, setSessionTime] = useState(0);

  // Active Session Duration Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatSessionTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const totalOps = analytics.aesCount + analytics.desCount + analytics.rsaCount;

  // Determine most used algorithm
  const getMostUsed = () => {
    const { aesCount, desCount, rsaCount } = analytics;
    if (aesCount === 0 && desCount === 0 && rsaCount === 0) return 'NONE';
    if (aesCount >= desCount && aesCount >= rsaCount) return 'AES-256';
    if (desCount >= aesCount && desCount >= rsaCount) return 'DES';
    return 'RSA';
  };

  // SVG Chart Dimensions & Computations
  const chartHeight = 160;
  const chartWidth = 320;
  const maxVal = Math.max(analytics.aesCount, analytics.desCount, analytics.rsaCount, 1);
  
  const aesHeight = (analytics.aesCount / maxVal) * 100;
  const desHeight = (analytics.desCount / maxVal) * 100;
  const rsaHeight = (analytics.rsaCount / maxVal) * 100;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Top Banner section */}
      <div 
        className="glass-panel"
        style={{
          padding: '24px 30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}
      >
        <div>
          <h2 style={{ fontSize: '26px', marginBottom: '6px' }} className="cyber-title">
            CRYPTOGRAPHIC CONTROL DASHBOARD
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
            Welcome to SecureCrypt Central. Monitor algorithms, process payloads, and view real-time encryption analytics.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="cyber-badge cyber-badge-success">
            <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--success)', borderRadius: '50%' }} />
            NODE ONLINE
          </span>
        </div>
      </div>

      {/* Stats Counter Section */}
      <div className="stats-grid">
        {/* Card 1: Total Operations */}
        <div className="glass-panel glass-panel-hover stat-card">
          <div className="stat-header">
            <span>TOTAL OPERATIONS</span>
            <ThunderboltOutlined />
          </div>
          <div>
            <div className="stat-value">{totalOps}</div>
            <div className="stat-footer">Operations in current session</div>
          </div>
        </div>

        {/* Card 2: Most Used */}
        <div className="glass-panel glass-panel-hover stat-card">
          <div className="stat-header">
            <span>MOST USED ALGORITHM</span>
            <DashboardOutlined />
          </div>
          <div>
            <div className="stat-value">{getMostUsed()}</div>
            <div className="stat-footer">Highest frequency algorithm</div>
          </div>
        </div>

        {/* Card 3: Bytes Processed */}
        <div className="glass-panel glass-panel-hover stat-card">
          <div className="stat-header">
            <span>DATA PROCESSED</span>
            <CodeOutlined />
          </div>
          <div>
            <div className="stat-value">{analytics.bytesProcessed} B</div>
            <div className="stat-footer">Cumulative transaction size</div>
          </div>
        </div>

        {/* Card 4: Session Duration */}
        <div className="glass-panel glass-panel-hover stat-card">
          <div className="stat-header">
            <span>SESSION RUNTIME</span>
            <CompassOutlined />
          </div>
          <div>
            <div className="stat-value">{formatSessionTime(sessionTime)}</div>
            <div className="stat-footer">Active since environment initialization</div>
          </div>
        </div>
      </div>

      {/* Encryption Module Launch Cards */}
      <div>
        <h3 style={{ fontSize: '18px', marginBottom: '15px', color: 'var(--accent)', fontFamily: 'var(--font-display)' }}>
          AVAILABLE ENCRYPTION MODULES
        </h3>
        <div className="crypto-grid">
          {/* AES module card */}
          <div className="glass-panel glass-panel-hover" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ padding: '10px', background: 'rgba(100, 255, 218, 0.1)', borderRadius: '8px', color: 'var(--accent)' }}>
                <LockOutlined style={{ fontSize: '24px' }} />
              </div>
              <div>
                <h4 style={{ fontSize: '18px', color: '#FFFFFF' }}>AES Encryption</h4>
                <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--success)' }}>SYMMETRIC (HIGH STRENGTH)</span>
              </div>
            </div>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              Advanced Encryption Standard (AES) supports 128, 192, and 256-bit keys. The global cryptographic standard for secure commercial transactions.
            </p>
            <button 
              className="cyber-button cyber-button-primary"
              style={{ marginTop: 'auto', width: '100%' }}
              onClick={() => setActiveTab('aes')}
            >
              Open AES Module
            </button>
          </div>

          {/* DES module card */}
          <div className="glass-panel glass-panel-hover" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ padding: '10px', background: 'rgba(255, 94, 126, 0.1)', borderRadius: '8px', color: 'var(--danger)' }}>
                <KeyOutlined style={{ fontSize: '24px' }} />
              </div>
              <div>
                <h4 style={{ fontSize: '18px', color: '#FFFFFF' }}>DES Encryption</h4>
                <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--danger)' }}>SYMMETRIC (LEGACY / WEAK)</span>
              </div>
            </div>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              Data Encryption Standard (DES) encrypts using a 56-bit effective key. Vulnerable to brute force attacks, analyzed here for academic and historical comparative study.
            </p>
            <button 
              className="cyber-button cyber-button-danger"
              style={{ marginTop: 'auto', width: '100%' }}
              onClick={() => setActiveTab('des')}
            >
              Open DES Module
            </button>
          </div>

          {/* RSA module card */}
          <div className="glass-panel glass-panel-hover" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ padding: '10px', background: 'rgba(0, 240, 255, 0.1)', borderRadius: '8px', color: 'var(--accent-secondary)' }}>
                <SafetyOutlined style={{ fontSize: '24px' }} />
              </div>
              <div>
                <h4 style={{ fontSize: '18px', color: '#FFFFFF' }}>RSA Encryption</h4>
                <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--accent-secondary)' }}>ASYMMETRIC (SECURE)</span>
              </div>
            </div>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              Rivest–Shamir–Adleman (RSA) asymmetric encryption utilizes separate public/private key pairs. Perfect for digital signatures and secure key exchanges.
            </p>
            <button 
              className="cyber-button cyber-button-secondary"
              style={{ marginTop: 'auto', width: '100%' }}
              onClick={() => setActiveTab('rsa')}
            >
              Open RSA Module
            </button>
          </div>
        </div>
      </div>

      {/* Analytics Visuals & Activity Log Section */}
      <div className="dashboard-layout">
        
        {/* Left Hand: Custom SVG Analytics Chart & Live Console */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
          
          {/* Analytics Chart Panel */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', marginBottom: '20px', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ThunderboltOutlined style={{ color: 'var(--accent)' }} />
              ALGORITHM UTILITY METRICS
            </h3>
            
            <div 
              style={{ 
                display: 'flex', 
                justifyContent: 'space-around', 
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '20px'
              }}
            >
              {/* Custom SVG Bar Chart */}
              <div style={{ position: 'relative' }}>
                <svg width={chartWidth} height={chartHeight}>
                  {/* Grid Lines */}
                  <line x1="40" y1="10" x2="300" y2="10" stroke="var(--bg-tertiary)" strokeDasharray="4 4" />
                  <line x1="40" y1="65" x2="300" y2="65" stroke="var(--bg-tertiary)" strokeDasharray="4 4" />
                  <line x1="40" y1="120" x2="300" y2="120" stroke="var(--bg-tertiary)" strokeDasharray="4 4" />
                  <line x1="40" y1="120" x2="300" y2="120" stroke="var(--text-muted)" strokeWidth="1.5" />
                  
                  {/* Y Axis line */}
                  <line x1="40" y1="10" x2="40" y2="120" stroke="var(--text-muted)" strokeWidth="1.5" />
                  
                  {/* AES Bar */}
                  <rect 
                    x="75" 
                    y={120 - aesHeight} 
                    width="40" 
                    height={aesHeight} 
                    fill="var(--accent)"
                    rx="2"
                    style={{ transition: 'height 0.5s ease, y 0.5s ease' }}
                  />
                  {/* AES Label Count */}
                  <text x="95" y={Math.max(115 - aesHeight, 25)} fill="#FFFFFF" fontSize="12" fontFamily="var(--font-mono)" textAnchor="middle">
                    {analytics.aesCount}
                  </text>

                  {/* DES Bar */}
                  <rect 
                    x="155" 
                    y={120 - desHeight} 
                    width="40" 
                    height={desHeight} 
                    fill="var(--danger)"
                    rx="2"
                    style={{ transition: 'height 0.5s ease, y 0.5s ease' }}
                  />
                  {/* DES Label Count */}
                  <text x="175" y={Math.max(115 - desHeight, 25)} fill="#FFFFFF" fontSize="12" fontFamily="var(--font-mono)" textAnchor="middle">
                    {analytics.desCount}
                  </text>

                  {/* RSA Bar */}
                  <rect 
                    x="235" 
                    y={120 - rsaHeight} 
                    width="40" 
                    height={rsaHeight} 
                    fill="var(--accent-secondary)"
                    rx="2"
                    style={{ transition: 'height 0.5s ease, y 0.5s ease' }}
                  />
                  {/* RSA Label Count */}
                  <text x="255" y={Math.max(115 - rsaHeight, 25)} fill="#FFFFFF" fontSize="12" fontFamily="var(--font-mono)" textAnchor="middle">
                    {analytics.rsaCount}
                  </text>

                  {/* X Labels */}
                  <text x="95" y="140" fill="var(--text-secondary)" fontSize="11" fontFamily="var(--font-display)" textAnchor="middle">AES</text>
                  <text x="175" y="140" fill="var(--text-secondary)" fontSize="11" fontFamily="var(--font-display)" textAnchor="middle">DES</text>
                  <text x="255" y="140" fill="var(--text-secondary)" fontSize="11" fontFamily="var(--font-display)" textAnchor="middle">RSA</text>
                </svg>
              </div>

              {/* Data Summary Legend */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '150px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '12px', height: '12px', background: 'var(--accent)', borderRadius: '3px' }} />
                  <div style={{ fontSize: '13px' }}>AES-256 Symmetric</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '12px', height: '12px', background: 'var(--danger)', borderRadius: '3px' }} />
                  <div style={{ fontSize: '13px' }}>DES Symmetric</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '12px', height: '12px', background: 'var(--accent-secondary)', borderRadius: '3px' }} />
                  <div style={{ fontSize: '13px' }}>RSA Asymmetric</div>
                </div>
                {totalOps === 0 && (
                  <div style={{ fontSize: '12px', color: 'var(--danger)', marginTop: '5px', fontStyle: 'italic' }}>
                    No operations recorded yet. Try encrypting some text!
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Cyber Terminal Logs Panel */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', marginBottom: '15px', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CodeOutlined style={{ color: 'var(--accent)' }} />
              SECURECRYPT SYSTEM LOGS
            </h3>
            <div className="terminal-console">
              <div className="cyber-scanline" />
              {consoleLogs.map((log, index) => (
                <div key={index} className="terminal-line">
                  <span className="terminal-prefix">&gt;</span>
                  <span>{log}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Hand: Recent Activity Feed */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '20px', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <HistoryOutlined style={{ color: 'var(--accent)' }} />
            RECENT ACTIVITY
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', overflowY: 'auto', flexGrow: 1, maxHeight: '425px' }}>
            {history.length === 0 ? (
              <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '40px', fontStyle: 'italic', fontSize: '14px' }}>
                No recent activity records.
              </div>
            ) : (
              history.map((op) => (
                <div 
                  key={op.id}
                  style={{
                    padding: '12px 15px',
                    border: '1px solid var(--bg-tertiary)',
                    borderRadius: '8px',
                    background: 'rgba(10, 25, 47, 0.4)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span 
                      style={{ 
                        fontFamily: 'var(--font-display)', 
                        fontSize: '13px', 
                        color: op.action === 'Encrypt' || op.action === 'KeyGen' ? 'var(--accent)' : 'var(--accent-secondary)',
                        fontWeight: 600
                      }}
                    >
                      {op.algorithm} // {op.action.toUpperCase()}
                    </span>
                    <span 
                      className={`cyber-badge ${op.status === 'success' ? 'cyber-badge-success' : 'cyber-badge-warning'}`}
                      style={{ fontSize: '9px', padding: '2px 6px' }}
                    >
                      {op.status === 'success' ? 'OK' : 'INSECURE'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-secondary)' }}>
                    <span>Size: {op.size}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}>{op.timestamp}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
