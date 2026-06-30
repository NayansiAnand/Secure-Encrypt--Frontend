import { useState } from 'react';
import { 
  CopyOutlined, 
  ClearOutlined, 
  EyeOutlined, 
  EyeInvisibleOutlined, 
  UploadOutlined,
  WarningOutlined,
  InfoCircleOutlined
} from '@ant-design/icons';
import { encryptDES, decryptDES, generateRandomKey } from '../utils/crypto';

const DESPage = ({ recordOperation, addLog }) => {
  const [inputText, setInputText] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [outputText, setOutputText] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [activeStep, setActiveStep] = useState(null); // 'ip', 'rounds', 'swap', 'fp', 'output'

  // DES Key validation (Standard DES requires exactly 8 characters / 64 bits)
  const validateKey = () => {
    if (!secretKey) return { label: 'NO KEY', class: 'cyber-badge-danger', valid: false };
    if (secretKey.length !== 8) {
      return { 
        label: `INVALID SIZE (${secretKey.length} chars)`, 
        class: 'cyber-badge-danger', 
        valid: false,
        tip: 'DES keys MUST be exactly 8 characters (64 bits, 56 bits effective).' 
      };
    }
    return { 
      label: 'VULNERABLE (56-bit effective)', 
      class: 'cyber-badge-warning', 
      valid: true,
      tip: 'Key size is correct for DES, but vulnerable to modern brute-force attacks.'
    };
  };

  const handleGenerateKey = () => {
    const key = generateRandomKey(8); // exactly 8 characters
    setSecretKey(key);
    setErrorMsg('');
    setSuccessMsg('Random 8-character DES key generated.');
    addLog('DES: Generated random 8-character secret key.');
  };

  const handleEncrypt = () => {
    const keyCheck = validateKey();
    if (!inputText) {
      setErrorMsg('Error: Please enter plaintext input to encrypt.');
      return;
    }
    if (!keyCheck.valid) {
      setErrorMsg(keyCheck.tip || 'Error: Please enter a valid 8-character secret key.');
      return;
    }

    setErrorMsg('');
    setSuccessMsg('');
    setActiveStep('ip');

    try {
      const result = encryptDES(inputText, secretKey);
      
      let step = 0;
      const steps = ['ip', 'rounds', 'swap', 'fp', 'output'];
      const interval = setInterval(() => {
        setActiveStep(steps[step]);
        step++;
        if (step >= steps.length) {
          clearInterval(interval);
          setOutputText(result);
          setSuccessMsg('Encryption completed. Note: Payload is insecure by modern standards.');
          recordOperation('DES', 'Encrypt', new Blob([inputText]).size, 'warning'); // status is warning due to weak algo
          addLog('DES: Encrypted payload (Warning: Weak Algorithm).');
          setTimeout(() => setActiveStep(null), 1500);
        }
      }, 200);

    } catch (error) {
      setErrorMsg(error.message);
      recordOperation('DES', 'Encrypt', 0, 'fail');
      setActiveStep(null);
    }
  };

  const handleDecrypt = () => {
    const keyCheck = validateKey();
    if (!inputText) {
      setErrorMsg('Error: Please enter encrypted Base64 input.');
      return;
    }
    if (!keyCheck.valid) {
      setErrorMsg(keyCheck.tip || 'Error: Please enter a valid 8-character secret key.');
      return;
    }

    setErrorMsg('');
    setSuccessMsg('');
    setActiveStep('fp');

    try {
      const result = decryptDES(inputText, secretKey);
      
      let step = 0;
      const steps = ['swap', 'rounds', 'ip', 'output'];
      const interval = setInterval(() => {
        setActiveStep(steps[step]);
        step++;
        if (step >= steps.length) {
          clearInterval(interval);
          setOutputText(result);
          setSuccessMsg('Decryption completed successfully.');
          recordOperation('DES', 'Decrypt', new Blob([result]).size, 'warning');
          addLog('DES: Decrypted ciphertext payload.');
          setTimeout(() => setActiveStep(null), 1500);
        }
      }, 200);

    } catch (error) {
      setErrorMsg(error.message);
      recordOperation('DES', 'Decrypt', 0, 'fail');
      setActiveStep(null);
    }
  };

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setSuccessMsg('Result copied to clipboard.');
    addLog('DES: Copied output string to clipboard.');
  };

  const handleClear = () => {
    setInputText('');
    setSecretKey('');
    setOutputText('');
    setErrorMsg('');
    setSuccessMsg('');
    setActiveStep(null);
    addLog('DES: Console cleared.');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setInputText(event.target.result);
      setSuccessMsg(`File loaded successfully: ${file.name}`);
      addLog(`DES: Loaded plain text file "${file.name}" (${file.size} bytes).`);
    };
    reader.readAsText(file);
  };

  const keyCheck = validateKey();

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
            DES CRYPTOGRAPHIC MODULE (DATA ENCRYPTION STANDARD)
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
            Data Encryption Standard (DES) is a legacy symmetric-key block cipher developed in the 1970s.
          </p>
        </div>
      </div>

      {/* Modern Vulnerability Alert Banner */}
      <div 
        className="glass-panel"
        style={{
          padding: '20px',
          borderLeft: '4px solid var(--danger)',
          background: 'rgba(255, 94, 126, 0.08)',
          display: 'flex',
          gap: '15px',
          alignItems: 'flex-start'
        }}
      >
        <WarningOutlined style={{ color: 'var(--danger)', fontSize: '22px', marginTop: '3px' }} />
        <div>
          <h4 style={{ color: 'var(--danger)', fontSize: '15px', fontFamily: 'var(--font-display)', marginBottom: '4px' }}>
            CRITICAL CYBERSECURITY ADVISORY: DEPRECATED ALGORITHM
          </h4>
          <p style={{ fontSize: '13.5px', color: 'var(--text-primary)', lineHeight: '1.4' }}>
            DES has been officially deprecated by NIST since 2005. It utilizes a 56-bit key size which makes it extremely vulnerable to brute-force attacks. In 1999, the EFF built the <em>DES Cracker</em> which cracked a DES key in 22 hours. Today, it can be cracked in minutes. Use AES instead.
          </p>
        </div>
      </div>

      {/* Main Core Layout: Input/Output Forms & Flowchart */}
      <div className="encryption-container">
        
        {/* Left Side: Operations Card */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '16px', color: 'var(--danger)', fontFamily: 'var(--font-display)' }}>
            CRYPTO CONFIGURATION (LEGACY)
          </h3>

          {/* Form Messages */}
          {errorMsg && (
            <div style={{ padding: '12px', background: 'rgba(255, 94, 126, 0.1)', border: '1px solid rgba(255, 94, 126, 0.3)', color: 'var(--danger)', borderRadius: '6px', fontSize: '13px', fontFamily: 'var(--font-mono)' }}>
              {errorMsg}
            </div>
          )}
          {successMsg && (
            <div style={{ padding: '12px', background: 'rgba(57, 255, 20, 0.1)', border: '1px solid rgba(57, 255, 20, 0.3)', color: 'var(--success)', borderRadius: '6px', fontSize: '13px', fontFamily: 'var(--font-mono)' }}>
              {successMsg}
            </div>
          )}

          {/* Text Input area */}
          <div>
            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label className="cyber-label" style={{ margin: 0 }}>Input Payload</label>
              <label 
                style={{ 
                  color: 'var(--accent)', 
                  cursor: 'pointer', 
                  fontSize: '12px', 
                  fontFamily: 'var(--font-display)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <UploadOutlined /> Upload File
                <input 
                  type="file" 
                  accept=".txt,.json,.xml,.csv,.log" 
                  onChange={handleFileUpload} 
                  style={{ display: 'none' }} 
                />
              </label>
            </div>
            <textarea
              className="cyber-input"
              rows="5"
              placeholder="Enter plaintext to encrypt, or Base64 string to decrypt..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>

          {/* Secret Key Input area */}
          <div>
            <label className="cyber-label">Secret Cipher Key (Exactly 8 ASCII characters)</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showKey ? 'text' : 'password'}
                className="cyber-input"
                placeholder="Enter 8-character key..."
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
                maxLength={8}
                style={{ paddingRight: '120px' }}
              />
              <div 
                style={{ 
                  position: 'absolute', 
                  right: '10px', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'center'
                }}
              >
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '16px' }}
                >
                  {showKey ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                </button>
                <button
                  type="button"
                  className="cyber-button"
                  style={{ padding: '4px 10px', fontSize: '10px' }}
                  onClick={handleGenerateKey}
                >
                  Gen Key
                </button>
              </div>
            </div>

            {/* Key strength badge */}
            <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                Security Vulnerability Index:
              </span>
              <span className={`cyber-badge ${keyCheck.class}`}>
                {keyCheck.label}
              </span>
            </div>
          </div>

          {/* Encrypt / Decrypt actions */}
          <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
            <button
              onClick={handleEncrypt}
              className="cyber-button cyber-button-primary"
              style={{ flex: 1, padding: '14px 0' }}
            >
              Encrypt payload (DES)
            </button>
            <button
              onClick={handleDecrypt}
              className="cyber-button cyber-button-secondary"
              style={{ flex: 1, padding: '14px 0' }}
            >
              Decrypt payload (DES)
            </button>
          </div>

          {/* Output text area */}
          <div style={{ marginTop: '10px' }}>
            <label className="cyber-label">Output Result</label>
            <textarea
              className="cyber-input"
              rows="5"
              readOnly
              placeholder="Output will be generated here..."
              value={outputText}
              style={{ background: '#071224', color: 'var(--danger)', borderStyle: 'dashed', borderColor: 'rgba(255, 94, 126, 0.4)' }}
            />
          </div>

          {/* Copy and Reset */}
          <div style={{ display: 'flex', gap: '15px' }}>
            <button
              onClick={handleCopy}
              className="cyber-button"
              style={{ flex: 1 }}
              disabled={!outputText}
            >
              <CopyOutlined /> Copy Result
            </button>
            <button
              onClick={handleClear}
              className="cyber-button cyber-button-danger"
              style={{ flex: 1 }}
            >
              <ClearOutlined /> Clear Panel
            </button>
          </div>
        </div>

        {/* Right Side: Interactive Flowchart Visualizer */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '16px', color: 'var(--danger)', fontFamily: 'var(--font-display)' }}>
            DES FEISTEL BLOCK SCHEMATIC
          </h3>
          
          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
            DES is a Feistel cipher that operates on 64-bit blocks. The blocks are split into left and right halves and modified using a round function over 16 rounds.
          </p>

          <div className="schematic-box" style={{ borderColor: 'rgba(255, 94, 126, 0.2)' }}>
            <div className={`flow-step ${activeStep === 'ip' ? 'active cyber-pulse' : ''}`}>
              1. Initial Permutation (IP)
              <div style={{ fontSize: '9px', opacity: 0.6, marginTop: '2px' }}>Rearranges bits in fixed order</div>
            </div>
            
            <div className="flow-arrow">&darr;</div>

            <div className={`flow-step ${activeStep === 'rounds' ? 'active cyber-pulse' : ''}`}>
              2. 16 Feistel Rounds
              <div style={{ fontSize: '9px', opacity: 0.6, marginTop: '2px' }}>Expansion, XOR subkey, S-Boxes</div>
            </div>

            <div className="flow-arrow">&darr;</div>

            <div className={`flow-step ${activeStep === 'swap' ? 'active cyber-pulse' : ''}`}>
              3. Left-Right Halves Swap
              <div style={{ fontSize: '9px', opacity: 0.6, marginTop: '2px' }}>Pre-output swapping stage</div>
            </div>

            <div className="flow-arrow">&darr;</div>

            <div className={`flow-step ${activeStep === 'fp' ? 'active cyber-pulse' : ''}`}>
              4. Final Permutation (FP / IP-1)
              <div style={{ fontSize: '9px', opacity: 0.6, marginTop: '2px' }}>Reverses initial permutation</div>
            </div>

            <div className="flow-arrow">&darr;</div>

            <div className={`flow-step ${activeStep === 'output' ? 'active cyber-pulse' : ''}`} style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}>
              Completed DES Cipher Block
              <div style={{ fontSize: '9px', color: 'var(--danger)', marginTop: '2px' }}>Insecure 64-bit Output</div>
            </div>
          </div>

          <div 
            style={{ 
              background: 'rgba(255, 94, 126, 0.05)', 
              padding: '15px', 
              border: '1px solid rgba(255, 94, 126, 0.15)', 
              borderRadius: '8px',
              fontSize: '12.5px',
              lineHeight: '1.4',
              color: 'var(--text-secondary)',
              display: 'flex',
              gap: '10px'
            }}
          >
            <InfoCircleOutlined style={{ color: 'var(--danger)', fontSize: '16px', marginTop: '2px' }} />
            <div>
              <strong>Security Fact:</strong> Because DES effectively only uses a 56-bit key size (the 8th bits of each byte are parity bits), there are only 2<sup>56</sup> possible keys (7.2 x 10<sup>16</sup>), easily search-exhausted today.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DESPage;
