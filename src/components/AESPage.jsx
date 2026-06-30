import { useState } from 'react';
import { 
  CopyOutlined, 
  ClearOutlined, 
  EyeOutlined, 
  EyeInvisibleOutlined, 
  UploadOutlined,
  InfoCircleOutlined
} from '@ant-design/icons';
import { encryptAES, decryptAES, generateRandomKey } from '../utils/crypto';

const AESPage = ({ recordOperation, addLog }) => {
  const [inputText, setInputText] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [keySize, setKeySize] = useState(256); // 128, 192, 256 bits
  const [outputText, setOutputText] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [activeStep, setActiveStep] = useState(null); // 'input', 'key', 'sub', 'shift', 'mix', 'round', 'output'

  // Dynamic Key Strength Indicator
  const getKeyStrength = () => {
    if (!secretKey) return { label: 'NO KEY', class: 'cyber-badge-danger', bits: 0 };
    const len = secretKey.length;
    // Map char length to security profile
    if (len < 8) return { label: 'WEAK (Short)', class: 'cyber-badge-danger', bits: len * 8 };
    if (len < 16) return { label: 'MODERATE', class: 'cyber-badge-warning', bits: len * 8 };
    return { label: 'SECURE (AES-' + keySize + ' compliant)', class: 'cyber-badge-success', bits: len * 8 };
  };

  const handleGenerateKey = () => {
    // 128-bit key = 16 chars, 192-bit = 24 chars, 256-bit = 32 chars
    const charLen = keySize / 8;
    const key = generateRandomKey(charLen);
    setSecretKey(key);
    setErrorMsg('');
    setSuccessMsg('Random key generated successfully.');
    addLog(`AES: Generated random ${keySize}-bit secret key.`);
  };

  const handleEncrypt = () => {
    if (!inputText) {
      setErrorMsg('Error: Please enter plaintext input to encrypt.');
      return;
    }
    if (!secretKey) {
      setErrorMsg('Error: Please enter a secret key.');
      return;
    }

    setErrorMsg('');
    setSuccessMsg('');
    setActiveStep('sub'); // Trigger visualization steps animation

    try {
      // Simulate cryptographic rounds delay for animation visual
      const result = encryptAES(inputText, secretKey);
      
      let step = 0;
      const steps = ['sub', 'shift', 'mix', 'round', 'output'];
      const interval = setInterval(() => {
        setActiveStep(steps[step]);
        step++;
        if (step >= steps.length) {
          clearInterval(interval);
          setOutputText(result);
          setSuccessMsg('Encryption completed successfully.');
          recordOperation('AES-' + keySize, 'Encrypt', new Blob([inputText]).size);
          addLog(`AES-${keySize}: Encrypted ${inputText.length} characters of plaintext.`);
          setTimeout(() => setActiveStep(null), 1500);
        }
      }, 200);

    } catch (error) {
      setErrorMsg(error.message);
      recordOperation('AES-' + keySize, 'Encrypt', 0, 'fail');
      setActiveStep(null);
    }
  };

  const handleDecrypt = () => {
    if (!inputText) {
      setErrorMsg('Error: Please enter encrypted Base64 input to decrypt.');
      return;
    }
    if (!secretKey) {
      setErrorMsg('Error: Please enter a secret key.');
      return;
    }

    setErrorMsg('');
    setSuccessMsg('');
    setActiveStep('sub');

    try {
      const result = decryptAES(inputText, secretKey);
      
      let step = 0;
      const steps = ['round', 'mix', 'shift', 'sub', 'output'];
      const interval = setInterval(() => {
        setActiveStep(steps[step]);
        step++;
        if (step >= steps.length) {
          clearInterval(interval);
          setOutputText(result);
          setSuccessMsg('Decryption completed successfully.');
          recordOperation('AES-' + keySize, 'Decrypt', new Blob([result]).size);
          addLog(`AES-${keySize}: Decrypted ciphertext payload.`);
          setTimeout(() => setActiveStep(null), 1500);
        }
      }, 200);

    } catch (error) {
      setErrorMsg(error.message);
      recordOperation('AES-' + keySize, 'Decrypt', 0, 'fail');
      setActiveStep(null);
    }
  };

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setSuccessMsg('Result copied to clipboard.');
    addLog('AES: Copied output string to clipboard.');
  };

  const handleClear = () => {
    setInputText('');
    setSecretKey('');
    setOutputText('');
    setErrorMsg('');
    setSuccessMsg('');
    setActiveStep(null);
    addLog('AES: Console cleared.');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setInputText(event.target.result);
      setSuccessMsg(`File loaded successfully: ${file.name}`);
      addLog(`AES: Loaded plain text file "${file.name}" (${file.size} bytes).`);
    };
    reader.readAsText(file);
  };

  const keyStrength = getKeyStrength();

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
            AES CRYPTOGRAPHIC MODULE (AES-128 / 192 / 256)
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
            Advanced Encryption Standard (AES) is a symmetric block cipher selected by NIST in 2001 to protect sensitive data.
          </p>
        </div>
      </div>

      {/* Main Core Layout: Input/Output Forms & Flowchart */}
      <div className="encryption-container">
        
        {/* Left Side: Operations Card */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '16px', color: 'var(--accent)', fontFamily: 'var(--font-display)' }}>
            CRYPTO CONFIGURATION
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

          {/* Key Size Config */}
          <div>
            <label className="cyber-label">Key Size Specification</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              {[128, 192, 256].map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`cyber-button ${keySize === size ? 'cyber-button-primary' : ''}`}
                  style={{ flex: 1, padding: '8px 0', fontSize: '12px' }}
                  onClick={() => {
                    setKeySize(size);
                    addLog(`AES: Configured algorithm to AES-${size}.`);
                  }}
                >
                  {size} Bit
                </button>
              ))}
            </div>
          </div>

          {/* Text Input area */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label className="cyber-label" style={{ margin: 0 }}>Input Payload (Plaintext / Base64 Ciphertext)</label>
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
              placeholder="Enter text to encrypt, or encrypted Base64 string to decrypt..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>

          {/* Secret Key Input area */}
          <div>
            <label className="cyber-label">Secret Cipher Key</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showKey ? 'text' : 'password'}
                className="cyber-input"
                placeholder="Enter secret key..."
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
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
                Strength Profile:
              </span>
              <span className={`cyber-badge ${keyStrength.class}`}>
                {keyStrength.label} ({keyStrength.bits} bits)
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
              Encrypt payload
            </button>
            <button
              onClick={handleDecrypt}
              className="cyber-button cyber-button-secondary"
              style={{ flex: 1, padding: '14px 0' }}
            >
              Decrypt payload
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
              style={{ background: '#071224', color: 'var(--accent)', borderStyle: 'dashed' }}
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
          <h3 style={{ fontSize: '16px', color: 'var(--accent)', fontFamily: 'var(--font-display)' }}>
            AES BLOCK ALGORITHM SCHEMATIC
          </h3>
          
          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
            AES processes data blocks of 128-bits in a 4x4 matrix, running multiple rounds (10 rounds for 128-bit, 12 rounds for 192-bit, 14 rounds for 256-bit). Below is the mathematical round execution:
          </p>

          <div className="schematic-box">
            <div className={`flow-step ${activeStep === 'sub' ? 'active cyber-pulse' : ''}`}>
              1. SubBytes (Byte Substitution)
              <div style={{ fontSize: '9px', opacity: 0.6, marginTop: '2px' }}>Non-linear S-Box Mapping</div>
            </div>
            
            <div className="flow-arrow">&darr;</div>

            <div className={`flow-step ${activeStep === 'shift' ? 'active cyber-pulse' : ''}`}>
              2. ShiftRows (Row Shifting)
              <div style={{ fontSize: '9px', opacity: 0.6, marginTop: '2px' }}>Cyclic Transposition of Rows</div>
            </div>

            <div className="flow-arrow">&darr;</div>

            <div className={`flow-step ${activeStep === 'mix' ? 'active cyber-pulse' : ''}`}>
              3. MixColumns (Column Mixing)
              <div style={{ fontSize: '9px', opacity: 0.6, marginTop: '2px' }}>Matrix Multiplication</div>
            </div>

            <div className="flow-arrow">&darr;</div>

            <div className={`flow-step ${activeStep === 'round' ? 'active cyber-pulse' : ''}`}>
              4. AddRoundKey (XOR Subkey)
              <div style={{ fontSize: '9px', opacity: 0.6, marginTop: '2px' }}>State XOR Key Schedule</div>
            </div>

            <div className="flow-arrow">&darr;</div>

            <div className={`flow-step ${activeStep === 'output' ? 'active cyber-pulse' : ''}`} style={{ borderColor: 'var(--accent)' }}>
              Completed AES Block State
              <div style={{ fontSize: '9px', color: 'var(--accent)', marginTop: '2px' }}>Hex/Base64 Payload Out</div>
            </div>
          </div>

          <div 
            style={{ 
              background: 'rgba(17, 34, 64, 0.4)', 
              padding: '15px', 
              border: '1px solid var(--bg-tertiary)', 
              borderRadius: '8px',
              fontSize: '12.5px',
              lineHeight: '1.4',
              color: 'var(--text-secondary)',
              display: 'flex',
              gap: '10px'
            }}
          >
            <InfoCircleOutlined style={{ color: 'var(--accent)', fontSize: '16px', marginTop: '2px' }} />
            <div>
              <strong>Round Configuration:</strong> AES-{keySize} is executing {keySize === 128 ? '10' : keySize === 192 ? '12' : '14'} mathematical rounds utilizing key schedules expanded from your secret key.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AESPage;
