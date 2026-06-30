import { useState } from 'react';
import { 
  ArrowRightOutlined,
  AlertOutlined
} from '@ant-design/icons';

const ComparisonPage = ({ setActiveTab }) => {
  const [selectedAlgo, setSelectedAlgo] = useState('aes');

  const comparisonData = {
    aes: {
      name: 'Advanced Encryption Standard (AES)',
      type: 'Symmetric Block Cipher',
      security: 'Military-Grade (Extremely High)',
      speed: 'Very Fast (Hardware Accelerated)',
      keySizes: '128, 192, or 256 bits',
      usage: 'File encryption, database protection, Wi-Fi security (WPA3), government data encryption.',
      adv: 'Extremely secure, highly efficient, standard across modern software/hardware systems.',
      disadv: 'Requires a secure channel for sharing the secret key (Key Distribution Problem).',
      rating: { security: 5, speed: 5, keyExchange: 2 }
    },
    des: {
      name: 'Data Encryption Standard (DES)',
      type: 'Symmetric Block Cipher',
      security: 'Insecure / Obsolete',
      speed: 'Moderate (Legacy design)',
      keySizes: '56 bits (effective)',
      usage: 'Legacy hardware, old banking terminals (largely replaced by Triple DES / AES).',
      adv: 'Low computational footprint, simple hardware mapping.',
      disadv: '56-bit key size is too short; vulnerable to brute-force attacks in minutes.',
      rating: { security: 1, speed: 3, keyExchange: 2 }
    },
    rsa: {
      name: 'Rivest-Shamir-Adleman (RSA)',
      type: 'Asymmetric (Public Key) Cipher',
      security: 'Highly Secure (with 2048-bit keys)',
      speed: 'Slow (CPU-intensive mathematics)',
      keySizes: '1024, 2048, or 4096 bits',
      usage: 'TLS handshakes, SSH keys, digital signatures, secure key exchanges (PGP/GPG).',
      adv: 'Solves key distribution; encrypts with public key, decrypts only with private key.',
      disadv: 'Highly resource-intensive; limited to encrypting small payloads (cannot encrypt large files directly).',
      rating: { security: 5, speed: 1, keyExchange: 5 }
    }
  };

  const renderStars = (score) => {
    return (
      <div style={{ display: 'flex', gap: '4px', color: 'var(--accent)' }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span 
            key={i} 
            style={{ 
              fontSize: '14px', 
              opacity: i < score ? 1 : 0.25,
              textShadow: i < score ? '0 0 5px rgba(var(--accent-rgb), 0.5)' : 'none' 
            }}
          >
            &#9733;
          </span>
        ))}
      </div>
    );
  };

  const current = comparisonData[selectedAlgo];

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
            CRYPTOGRAPHIC ALGORITHM ANALYSIS
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
            Compare specifications, key layouts, security levels, performance, and best use cases for AES, DES, and RSA.
          </p>
        </div>
      </div>

      {/* Structured Comparison Table */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '16px', marginBottom: '18px', color: 'var(--accent)', fontFamily: 'var(--font-display)' }}>
          ALGORITHM SPECIFICATION MATRIX
        </h3>
        
        <div className="cyber-table-container">
          <table className="cyber-table">
            <thead>
              <tr>
                <th>CRITERION</th>
                <th>AES (Symmetric)</th>
                <th>DES (Symmetric)</th>
                <th>RSA (Asymmetric)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 600, color: '#FFFFFF' }}>Security Level</td>
                <td><span className="cyber-badge cyber-badge-success">Military-Grade / Secure</span></td>
                <td><span className="cyber-badge cyber-badge-danger">Obsolete / Vulnerable</span></td>
                <td><span className="cyber-badge cyber-badge-success">Secure (2048+ bit)</span></td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600, color: '#FFFFFF' }}>Processing Speed</td>
                <td><span className="cyber-badge cyber-badge-success" style={{ background: 'rgba(57, 255, 20, 0.08)' }}>Very Fast</span></td>
                <td><span className="cyber-badge cyber-badge-warning" style={{ background: 'rgba(255, 190, 59, 0.08)' }}>Moderate</span></td>
                <td><span className="cyber-badge cyber-badge-danger" style={{ background: 'rgba(255, 94, 126, 0.08)' }}>Slow</span></td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600, color: '#FFFFFF' }}>Standard Key Sizes</td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>128, 192, 256 bits</td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>56 bits (effective)</td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>1024, 2048, 4096 bits</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600, color: '#FFFFFF' }}>Real-world Utility</td>
                <td>Bulk data, databases, HTTPS payload, WiFi encryption</td>
                <td>Legacy hardware systems, banking PIN pads (legacy)</td>
                <td>TLS handshakes, SSH keys, PGP key verification</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600, color: '#FFFFFF' }}>Advantages</td>
                <td>Extremely secure, hardware optimized, low memory use</td>
                <td>Simple mathematical execution, low hardware cost</td>
                <td>Solves key sharing issues, ideal for digital signatures</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600, color: '#FFFFFF' }}>Disadvantages</td>
                <td>Requires secure key exchange channel</td>
                <td>Brute-forceable in less than 24 hours</td>
                <td>High CPU cost, cannot encrypt payloads larger than key size</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Detail Explorer Cards */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1.8fr',
          gap: '25px'
        }}
        ref={(el) => {
          if (el) {
            if (window.innerWidth <= 992) {
              el.style.gridTemplateColumns = '1fr';
            }
          }
        }}
      >
        
        {/* Left Side: Algorithm Select List */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <h3 style={{ fontSize: '15px', color: 'var(--accent)', fontFamily: 'var(--font-display)' }}>
            METRIC SELECTOR
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {['aes', 'des', 'rsa'].map((id) => (
              <button
                key={id}
                type="button"
                className={`cyber-button ${selectedAlgo === id ? 'cyber-button-primary' : ''}`}
                style={{ width: '100%', justifyContent: 'flex-start', padding: '15px' }}
                onClick={() => setSelectedAlgo(id)}
              >
                {id.toUpperCase()} Profiler
              </button>
            ))}
          </div>

          <div style={{ borderTop: '1px solid var(--bg-tertiary)', paddingTop: '15px', marginTop: 'auto' }}>
            <h4 style={{ fontSize: '13px', color: '#FFFFFF', marginBottom: '8px' }}>PRACTICAL RULE:</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
              Modern secure systems use <strong>Hybrid Encryption</strong>: encrypting files with <strong>AES-256</strong> (fast), and using <strong>RSA-2048</strong> to securely share the AES key.
            </p>
          </div>
        </div>

        {/* Right Side: Detailed Profiler View */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <h3 style={{ fontSize: '18px', color: '#FFFFFF' }}>{current.name}</h3>
              <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{current.type}</span>
            </div>
            <button 
              className="cyber-button" 
              style={{ fontSize: '12px', padding: '6px 12px' }}
              onClick={() => setActiveTab(selectedAlgo)}
            >
              Open Module <ArrowRightOutlined />
            </button>
          </div>

          {/* Ratings grid */}
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
              gap: '15px',
              background: 'rgba(10, 25, 47, 0.4)',
              padding: '15px',
              borderRadius: '8px',
              border: '1px solid var(--bg-tertiary)'
            }}
          >
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '4px' }}>SECURITY LEVEL</div>
              {renderStars(current.rating.security)}
            </div>
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '4px' }}>EXECUTION SPEED</div>
              {renderStars(current.rating.speed)}
            </div>
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '4px' }}>KEY SHARING RATING</div>
              {renderStars(current.rating.keyExchange)}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
            <div>
              <strong>Key Size Details:</strong>
              <div style={{ color: 'var(--text-secondary)', marginTop: '4px', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>{current.keySizes}</div>
            </div>
            <div>
              <strong>Primary Use Case:</strong>
              <div style={{ color: 'var(--text-secondary)', marginTop: '4px', lineHeight: '1.4' }}>{current.usage}</div>
            </div>
            <div>
              <strong>Top Advantage:</strong>
              <div style={{ color: 'var(--success)', marginTop: '4px', lineHeight: '1.4' }}>{current.adv}</div>
            </div>
            <div>
              <strong>Primary Limitation:</strong>
              <div style={{ color: 'var(--danger)', marginTop: '4px', lineHeight: '1.4' }}>{current.disadv}</div>
            </div>
          </div>
        </div>

      </div>

      {/* Advisory section */}
      <div 
        className="glass-panel" 
        style={{ 
          padding: '20px', 
          display: 'flex', 
          gap: '15px', 
          alignItems: 'center', 
          borderLeft: '4px solid var(--accent-secondary)',
          background: 'rgba(0, 240, 255, 0.04)' 
        }}
      >
        <AlertOutlined style={{ color: 'var(--accent-secondary)', fontSize: '20px' }} />
        <div style={{ fontSize: '13.5px', lineHeight: '1.4' }}>
          <strong>Portfolio Presentation tip:</strong> When presenting this suite, point out the trade-off between speed and security. Symmetric key operations (AES) execute round operations extremely rapidly, whereas RSA asymmetric encryption involves large prime number modular exponentiations, making it approximately 1000x slower.
        </div>
      </div>
    </div>
  );
};

export default ComparisonPage;
