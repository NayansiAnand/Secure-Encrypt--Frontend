import { useState } from 'react';
import { 
  SettingOutlined, 
  SoundOutlined, 
  DeleteOutlined, 
  SecurityScanOutlined,
  ThunderboltOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';
import { playSound } from '../utils/audio';

const SettingsPage = ({ 
  themeAccent, 
  setThemeAccent, 
  audioEnabled, 
  setAudioEnabled, 
  onClearHistory, 
  addLog 
}) => {
  const [scanning, setScanning] = useState(false);
  const [showStatus, setShowStatus] = useState(false);

  const themeOptions = [
    { id: 'cyan', label: 'Cyber Teal', color: '#64FFDA' },
    { id: 'purple', label: 'Synth Purple', color: '#BD00FF' },
    { id: 'green', label: 'Matrix Green', color: '#39FF14' },
    { id: 'blue', label: 'Core Blue', color: '#3B82F6' },
    { id: 'amber', label: 'Rust Amber', color: '#F59E0B' }
  ];

  const handleAccentChange = (id) => {
    setThemeAccent(id);
    addLog(`System: Theme accent updated to ${id.toUpperCase()}.`);
  };

  const handleToggleAudio = (e) => {
    const enabled = e.target.checked;
    setAudioEnabled(enabled);
    if (enabled) {
      // Small sound beep validation
      setTimeout(() => playSound('success', true), 100);
    }
    addLog(`System: Sound effects ${enabled ? 'ENABLED' : 'DISABLED'}.`);
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear session history and reset analytics?')) {
      onClearHistory();
    }
  };

  const handleTriggerMockScan = () => {
    if (scanning) return;
    setScanning(true);
    setShowStatus(false);
    addLog('Security Audit: Triggering local sub-network port sweep...');
    playSound('click', audioEnabled);

    // Sequence of mock cybersecurity events
    setTimeout(() => {
      addLog('Security Audit: Querying active ports on firewall sub-grid... [12 ports found]');
    }, 800);

    setTimeout(() => {
      addLog('Security Audit: Testing cryptographic key modulus strength profiles... [OK]');
    }, 1600);

    setTimeout(() => {
      addLog('Security Audit: Sweeping system directories for plaintext passwords... [None Found]');
    }, 2400);

    setTimeout(() => {
      addLog('Security Audit: Audit complete. System integrity score: 100%.');
      setScanning(false);
      setShowStatus(true);
      playSound('success', audioEnabled);
      setTimeout(() => setShowStatus(false), 3000);
    }, 3200);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }} className="page-fade-in">
      
      {/* Title Header */}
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
          <h2 style={{ fontSize: '24px', marginBottom: '6px' }} className="cyber-title">
            CONSOLE CONFIGURATION & SETTINGS
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
            Customize the security environment variables, color profiles, audio diagnostics, and run system health checks.
          </p>
        </div>
      </div>

      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '30px'
        }}
        ref={(el) => {
          if (el) {
            if (window.innerWidth <= 992) {
              el.style.gridTemplateColumns = '1fr';
            }
          }
        }}
      >
        
        {/* Left Card: Aesthetics and Audio */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '16px', color: 'var(--accent)', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SettingOutlined />
            ENVIRONMENT GRAPHICS & THEMES
          </h3>

          {/* Theme Color Picker */}
          <div>
            <label className="cyber-label">Neon Accent Color Overlay</label>
            <div className="theme-grid">
              {themeOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`theme-btn ${themeAccent === opt.id ? 'active' : ''}`}
                  onClick={() => handleAccentChange(opt.id)}
                >
                  <span 
                    className="theme-color-dot" 
                    style={{ backgroundColor: opt.color }}
                  />
                  <span style={{ fontSize: '11px', fontWeight: 600 }}>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <hr style={{ borderColor: 'var(--bg-tertiary)', margin: '10px 0' }} />

          {/* Audio toggle */}
          <div>
            <h3 style={{ fontSize: '16px', color: 'var(--accent)', fontFamily: 'var(--font-display)', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <SoundOutlined />
              AUDIO SIGNALS
            </h3>
            
            <div 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                padding: '12px 15px',
                background: 'rgba(10, 25, 47, 0.4)',
                border: '1px solid var(--bg-tertiary)',
                borderRadius: '8px'
              }}
            >
              <div>
                <strong style={{ fontSize: '14px', color: '#FFFFFF' }}>Synthesized Interface Sounds</strong>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Enable retro audio response beeps for system locks, logs, and computations.
                </p>
              </div>
              <label 
                style={{ 
                  position: 'relative', 
                  display: 'inline-block', 
                  width: '46px', 
                  height: '24px',
                  cursor: 'pointer' 
                }}
              >
                <input 
                  type="checkbox" 
                  checked={audioEnabled}
                  onChange={handleToggleAudio}
                  style={{ opacity: 0, width: 0, height: 0 }} 
                />
                <span 
                  style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: audioEnabled ? 'var(--accent)' : 'rgba(23, 42, 69, 0.8)',
                    transition: '0.3s',
                    borderRadius: '24px',
                    boxShadow: audioEnabled ? '0 0 8px var(--accent)' : 'none'
                  }}
                >
                  <span 
                    style={{
                      position: 'absolute',
                      content: '""',
                      height: '18px',
                      width: '18px',
                      left: '3px',
                      bottom: '3px',
                      backgroundColor: '#FFFFFF',
                      transition: '0.3s',
                      borderRadius: '50%',
                      transform: audioEnabled ? 'translateX(22px)' : 'translateX(0)'
                    }}
                  />
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Right Card: Maintenance & Diagnostics */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '16px', color: 'var(--accent)', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SecurityScanOutlined />
            SYSTEM DIAGNOSTICS & AUDITS
          </h3>

          {/* Sweep triggers */}
          <div>
            <label className="cyber-label">Local Integrity Sweep</label>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '12px', lineHeight: '1.4' }}>
              Run an automated local audit to verify cryptographic moduli indices, file structures, and console interfaces.
            </p>
            <button
              type="button"
              className="cyber-button cyber-button-secondary"
              style={{ width: '100%', padding: '12px 0' }}
              onClick={handleTriggerMockScan}
              disabled={scanning}
            >
              {scanning ? (
                <>
                  <ThunderboltOutlined spin style={{ marginRight: '8px' }} />
                  Sweeping Network Sub-Grid...
                </>
              ) : (
                <>
                  <SecurityScanOutlined style={{ marginRight: '8px' }} />
                  Trigger Security Audit
                </>
              )}
            </button>
            
            {showStatus && (
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  color: 'var(--success)', 
                  fontSize: '13px', 
                  fontFamily: 'var(--font-mono)',
                  marginTop: '10px'
                }}
              >
                <CheckCircleOutlined />
                <span>INTEGRITY SECURE. 0 WARNINGS REPORTED.</span>
              </div>
            )}
          </div>

          <hr style={{ borderColor: 'var(--bg-tertiary)', margin: '5px 0' }} />

          {/* Reset button */}
          <div>
            <h3 style={{ fontSize: '15px', color: 'var(--danger)', fontFamily: 'var(--font-display)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <DeleteOutlined />
              DANGER ZONE
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px', lineHeight: '1.4' }}>
              Clearing the database will reset the local operation counts, erase your logs, and clear recent history entries.
            </p>
            <button
              onClick={handleClear}
              className="cyber-button cyber-button-danger"
              style={{ width: '100%', padding: '12px 0' }}
            >
              Clear Session Databases
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SettingsPage;
